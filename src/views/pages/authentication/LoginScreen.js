import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ImageBackground,
  Image,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {
  BackgroundRectImgBg,
  Logo,
  UserLogo,
  InstituteLogo,
  MerchantLogo,
} from '../../../assets/startUpImg';
import {useNavigation} from '@react-navigation/native';
import useAuth from '../../../hooks/useAuth';
import {showErrorToast, showSuccessToast} from '../../../config/Toast';
import {useToast} from 'react-native-toast-notifications';
import normalize from '../../../utils/normalize';
import {colors} from '../../../theme';
import Loader from '../../components/Loader';
import {useTranslation} from 'react-i18next';

const LoginScreen = ({route}) => {
  const {t} = useTranslation();
  const {userType} = route.params;

  console.log(userType, 'userTypeuserType');
  const navigation = useNavigation();
  const toast = useToast();
  const {loginUser, isLoading} = useAuth();

  const [usernameEmail, setUsernameEmail] = useState('');
  const [password, setPassword] = useState('');

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const handleLogin = async () => {
    if (!usernameEmail.trim()) {
      showErrorToast(toast, t('auth.emailValidation'));
      return;
    }
    if (!password.trim()) {
      showErrorToast(toast, t('auth.enterPassword'));
      return;
    }
    try {
      const response = await loginUser({
        usernameOrEmail: usernameEmail,
        password,
      });
      if (response) showSuccessToast(toast, t('auth.loginSuccess'));
    } catch (error) {
      showErrorToast(toast, error.message || t('auth.faildError'));
    }
  };

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: colors.white}}>
      <TouchableOpacity
        style={{position: 'absolute', top: 40, left: 20, zIndex: 10}}
        onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={24} color={'#000000'} />
      </TouchableOpacity>
      <Loader visible={isLoading} />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{flex: 1}}>
        <ScrollView
          contentContainerStyle={{flexGrow: 1}}
          keyboardShouldPersistTaps="handled"
          bounces={false}>
          {/* Top Logo Section */}
          <View style={styles.topSection}>
            <Logo style={styles.logo} />
          </View>

          <ImageBackground
            source={BackgroundRectImgBg}
            style={styles.background}
            resizeMode="cover">
            <View style={styles.formContainer}>
              {/* Avatar - Now relative, not absolute */}
              <View
                style={[
                  styles.avatarCircle,
                  {
                    borderRadius:
                      userType === 'User' ? normalize(65) : normalize(15),
                  },
                ]}>
                <Image
                  source={
                    userType === 'User'
                      ? UserLogo
                      : userType === 'Academia'
                      ? InstituteLogo
                      : MerchantLogo
                  }
                  style={styles.avatarIcon}
                  resizeMode="contain"
                />
              </View>

              <Text style={styles.title}>
                {userType === 'User'
                  ? t('startup.user')
                  : userType === 'Academia'
                  ? t('startup.academia')
                  : t('startup.merchant')}
                {` ${t('auth.login')}`}
              </Text>

              {/* Input Fields */}
              <View style={styles.inputWrapper}>
                <Text style={styles.label}>
                  {t('auth.usernameEmail')}{' '}
                  <Text style={styles.asterisk}>*</Text>
                </Text>
                <TextInput
                  style={styles.input}
                  placeholder={t('auth.email')}
                  placeholderTextColor="#aaa"
                  value={usernameEmail}
                  onChangeText={setUsernameEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>

              <View style={styles.inputWrapper}>
                <Text style={styles.label}>
                  {t('auth.password')} <Text style={styles.asterisk}>*</Text>
                </Text>
                <View style={styles.passwordRow}>
                  <TextInput
                    style={styles.passinput}
                    placeholder={t('auth.password')}
                    placeholderTextColor="#aaa"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!isPasswordVisible}
                  />
                  <TouchableOpacity
                    onPress={() => setIsPasswordVisible(!isPasswordVisible)}
                    style={styles.eyeIcon}>
                    <Ionicons
                      name={
                        !isPasswordVisible ? 'eye-off-outline' : 'eye-outline'
                      }
                      size={22}
                      color="#666"
                    />
                  </TouchableOpacity>
                </View>
              </View>

              <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
                <Text style={styles.loginBtnText}>{t('auth.login')}</Text>
              </TouchableOpacity>

              <View style={styles.footer}>
                <Text style={styles.footerText}>
                  {t('auth.newHere')} ?{' '}
                  <Text
                    style={styles.registerLink}
                    onPress={() =>
                      navigation.navigate('SignupScreen', {userType})
                    }>
                    {t('auth.registerNow')}
                  </Text>
                </Text>
              </View>

              <TouchableOpacity
                style={[styles.footer, {marginTop: 15}]}
                onPress={() => navigation.replace('ForgotScreen', {userType})}>
                <Text style={styles.registerLink}>
                  {t('auth.forgotPassword')}
                </Text>
              </TouchableOpacity>
            </View>
          </ImageBackground>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  topSection: {
    height: 180,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.white,
  },
  background: {
    flex: 1,
    minHeight: 500,
  },
  formContainer: {
    flex: 1,
    alignItems: 'center',
    paddingTop: normalize(40), // Spacing instead of absolute top
  },
  avatarCircle: {
    alignItems: 'center',
    marginBottom: normalize(20),
    backgroundColor: colors.white,
    width: normalize(120),
    height: normalize(120),
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.lightOrange,
    // Removed absolute position and top: -70
    marginTop: normalize(-60),
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  avatarIcon: {width: 80, height: 80},
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FF8719',
    marginBottom: 30,
  },
  inputWrapper: {width: '85%', marginBottom: 15},
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 10,
  },
  passwordRow: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },

  passinput: {
    flex: 1,
    paddingRight: 40, // 👈 eye icon ke liye space
    height: 52,
    backgroundColor: '#F8F8F8',
    borderWidth: 1.5,
    borderColor: '#E8E8E8',
    borderRadius: 14,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#333',
  },

  eyeIcon: {
    position: 'absolute',
    right: 10,
  },
  label: {fontSize: 14, color: '#555', marginBottom: 8, fontWeight: '500'},
  asterisk: {color: '#FF3B30'},
  input: {
    height: 52,
    backgroundColor: '#F8F8F8',
    borderWidth: 1.5,
    borderColor: '#E8E8E8',
    borderRadius: 14,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#333',
  },
  loginBtn: {
    width: '85%',
    backgroundColor: '#FF8719',
    height: 56,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  loginBtnText: {color: '#FFF', fontSize: 18, fontWeight: '700'},
  footer: {marginTop: 20, alignItems: 'center'},
  footerText: {fontSize: 14.5, color: '#777'},
  registerLink: {color: '#FF8719', fontWeight: '700'},
});

export default LoginScreen;
