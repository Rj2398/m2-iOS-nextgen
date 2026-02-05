import {useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {Platform} from 'react-native';
import notifee, {AuthorizationStatus, EventType} from '@notifee/react-native';
import messaging from '@react-native-firebase/messaging';
import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-community/netinfo';
import {KEYS} from '../config/constant';
import useAuth from './useAuth';

let channelId = '';

const usePush = ({navigationRef, isReadyRef}) => {
  const dispatch = useDispatch();
  const {registerDeviceToken} = useAuth();

  // Get userId from Redux
  const {userInfo} = useSelector(({user}) => user);
  const userId = userInfo?.userId;

  /**
   * Internal function to call the register API
   */
  const handleApiHit = async token => {
    // Check if we have the required data
    if (!userId || !token) {
      console.log('Missing userId or token, skipping API hit');
      return;
    }

    // 1. Check Internet Connection
    const networkState = await NetInfo.fetch();
    if (!networkState.isConnected) {
      console.log('No internet connection, skipping API hit');
      return;
    }

    const body = {
      userId: userId,
      platform: Platform.OS === 'android' ? 1 : 2,
      deviceToken: token,
      // Using token as deviceId since DeviceInfo is removed
      deviceId: token,
      appVersion: '1.0.0', // Hardcoded or pulled from a config file
    };

    try {
      console.log('Hitting Register Device API with body:', body);
      await registerDeviceToken(body);
      console.log('Device Token Registered Successfully');
    } catch (error) {
      console.error('Failed to register device token:', error);
    }
  };

  /**
   * Checks for permission, retrieves token, and hits API
   */
  const setUpPush = async () => {
    try {
      const authStatus = await messaging().hasPermission();
      const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;

      if (enabled) {
        const token = await messaging().getToken();
        console.log('FCM Token:', token);
        await AsyncStorage.setItem(KEYS.DEVICE_TOKEN, token);

        // API Call
        await handleApiHit(token);
      } else {
        const requestStatus = await messaging().requestPermission();
        if (requestStatus >= messaging.AuthorizationStatus.AUTHORIZED) {
          setUpPush();
        }
      }
    } catch (error) {
      console.error('Push Setup Error:', error);
    }
  };

  const createNotificationListener = async () => {
    await notifee.requestPermission();

    messaging().onMessage(async message => {
      if (!channelId) {
        channelId = await notifee.createChannel({
          id: 'default',
          name: 'Default',
        });
      }
      await notifee.displayNotification({
        title: message.notification?.title || 'Notification',
        body: message.notification?.body || 'New Message',
        android: {
          channelId,
          smallIcon: 'ic_launcher',
          pressAction: {id: 'default'},
        },
      });
    });

    notifee.onForegroundEvent(({type, detail}) => {
      if (type === EventType.PRESS && detail.notification?.data) {
        console.log('User tapped notification:', detail.notification.data);
      }
    });
  };

  useEffect(() => {
    const initialize = async () => {
      channelId = await notifee.createChannel({id: 'default', name: 'Default'});
      await setUpPush();
      await createNotificationListener();
    };

    initialize();
  }, [userId]); // Re-runs when user logs in/out

  return {};
};

export default usePush;
