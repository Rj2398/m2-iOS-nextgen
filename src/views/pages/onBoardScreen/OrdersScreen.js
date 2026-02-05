import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  FlatList,
  StatusBar,
} from 'react-native';

import ExportNotification from '../../components/ExportNotification';
import {SafeAreaView} from 'react-native-safe-area-context';
import NoOrder from '../../components/NoOrder';
import OrderFilterModal from '../../components/OrderFilterModal';
import UpdateStatusModal from '../../components/UpdateStatusModal';
import {useNavigation} from '@react-navigation/native';
import NetInfo from '@react-native-community/netinfo';
import GenericNetworkConnectivityError from '../../components/GenericNetworkConnectivityError';
import Header from '../../components/Header';
import permissions from '../../../config/permissions.json';
import NoPermissionView from '../../components/NoPermissionView';

const OrdersScreen = () => {
  // const permis = permissions.academia.order;
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [showNoOrder, setShowNoOrder] = useState(false);
  const [orderFilterVisible, setOrderVisible] = useState(false);
  const [updateOrderVisible, setUpdateOrderVisible] = useState(false);
  const navigation = useNavigation();
  const [showNotification, setShowNotification] = useState(true);
  const [isConnected, setIsConnected] = useState(true);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsConnected(state.isConnected);
    });
    return () => unsubscribe();
  }, []);

  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     setShowNoOrder(false);
  //   }, 5000);

  //   return () => clearTimeout(timer);
  // }, []);

  const mockOrders = [
    {
      id: 'ORD-2024-001',
      status: 'Delivered',
      items: 3,
      total: '$249.99',
      date: 'Jan 15, 2024',
      customerEmail: 'john.doe@example.com',
    },
    {
      id: 'ORD-2024-002',
      status: 'Processing',
      items: 2,
      total: '$189.50',
      date: 'Jan 16, 2024',
      customerEmail: 'jane.smith@example.com',
    },
    {
      id: 'ORD-2024-003',
      status: 'Pending',
      items: 5,
      total: '$459.95',
      date: 'Jan 17, 2024',
      customerEmail: 'mike.johnson@example.com',
    },
  ];

  const stats = [
    {
      label: 'Total Orders',
      value: '1,247',
      change: 12.5,
      isPositive: true,
      type: 'total',
    },
    {
      label: 'Pending',
      value: '89',
      change: -3.2,
      isPositive: false,
      type: 'Pending',
    },
    {
      label: 'Processing',
      value: '156',
      change: 8.7,
      isPositive: true,
      type: 'Processing',
    },
  ];

  const filteredOrders = mockOrders.filter(
    order =>
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerEmail.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const renderStatCard = ({item}) => (
    <View style={styles.statCard}>
      <Text
        style={[
          styles.statLabel,
          {
            color:
              item.type === 'total'
                ? '#3D3A3A'
                : item.type === 'Pending'
                ? '#C8A825'
                : '#FFAF66',
          },
        ]}>
        {item.value}
      </Text>
      <View style={styles.statValueRow}>
        <Text style={styles.statValue}>{item.label}</Text>
        <View style={styles.statChange}>
          <Text
            style={[
              styles.statChangeText,
              {color: item.isPositive ? '#059669' : '#C8A825'},
            ]}>
            {item.isPositive ? '↑' : '↓'} {Math.abs(item.change)}%
          </Text>
        </View>
      </View>
    </View>
  );

  const renderOrderCard = ({item}) => {
    const getStatusColor = status => {
      switch (status.toLowerCase()) {
        case 'delivered':
          return '#43A3A3';
        case 'processing':
          return '#FFAF66';
        case 'pending':
          return '#C8A825';
        case 'cancelled':
          return '#EF4444';
        default:
          return '#9CA3AF';
      }
    };

    return (
      <View style={styles.cardContainerNEW}>
        <View style={styles.headerRowNEW}>
          <Text style={styles.orderIdTextNEW}>{item.id}</Text>
          <View style={styles.headerRightNEW}>
            <View
              style={[
                styles.statusPillNEW,
                {backgroundColor: getStatusColor(item.status)},
              ]}>
              <Text style={styles.statusTextNEW}>{item.status}</Text>
            </View>
            <Text style={styles.moreIconNEW}>⋮</Text>
          </View>
        </View>

        <View style={styles.detailRowNEW}>
          <View style={styles.detailColumnLeftNEW}>
            <View style={styles.detailItemRowNEW}>
              <Text style={styles.labelNEW}>Items</Text>
              <Text style={styles.valueNEW}>{item.items}</Text>
            </View>
          </View>
          <View style={styles.detailColumnRightNEW}>
            <View style={styles.detailItemRowRightNEW}>
              <Text style={styles.labelNEW1}>Total</Text>
              <Text style={styles.totalValueNEW}>{item.total}</Text>
            </View>
          </View>
        </View>

        <View style={styles.detailRowNEW}>
          <View style={styles.detailColumnLeftNEW}>
            <View style={styles.detailItemRowNEW}>
              <Text style={styles.labelNEW}>Payment</Text>
              <View style={styles.paytmIcon}>
                <Image
                  source={require('../../../assets/images/ic_paypal_icon.png')}
                  style={{height: 14, width: 15, marginTop: 3}}
                  resizeMode="contain"
                />
                <Text style={styles.paymentValueNEW}>PayPal</Text>
              </View>
            </View>
            <View style={styles.promotionBadgeNEW}>
              <Text style={styles.promotionTextNEW}>Buy 2 Get 1</Text>
            </View>
          </View>
          <View style={styles.detailColumnRightNEW}>
            <View style={styles.detailItemRowRightNEW}>
              <Text style={styles.labelNEW}>Date</Text>
              <Text style={styles.valueNEW}>May 11, 2025</Text>
            </View>
            <View style={styles.productImagesContainerNEW}>
              <View
                style={[
                  styles.smallImagePlaceholderNEW,
                  {backgroundColor: '#f5e2d8'},
                ]}>
                <Image
                  source={require('../../../assets/images/ic_maggi.png')}
                  style={styles.productImg}
                />
              </View>
              <View
                style={[
                  styles.smallImagePlaceholderNEW,
                  {backgroundColor: '#d8f5d8'},
                ]}>
                <Image
                  source={require('../../../assets/images/ic_maggi.png')}
                  style={styles.productImg}
                />
              </View>
            </View>
          </View>
        </View>

        <View style={styles.actionRowNEW}>
          <TouchableOpacity
            style={styles.updateStatusButtonNEW}
            onPress={() => setUpdateOrderVisible(true)}>
            <Text style={styles.buttonTextPrimaryNEW}>Update Status</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.cancelOrderButtonNEW}>
            <Text style={styles.buttonTextSecondaryNEW}>View Invoice</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.viewMoreButtonNEW}
          onPress={() => navigation.navigate('OrderDetailsScreen')}>
          <Text style={styles.viewMoreTextNEW}>View More Details</Text>
          <Image
            source={require('../../../assets/images/ic_small_drop_down.png')}
            style={styles.dropdownIconNEW}
          />
        </TouchableOpacity>
      </View>
    );
  };

  // if (!permis) {
  //   return (
  //     <SafeAreaView style={styles.container}>
  //       <Header title="Orders" onBackPress={() => navigation.goBack()} />
  //       <NoPermissionView />
  //     </SafeAreaView>
  //   );
  // }

  return (
    <SafeAreaView style={{flex: 1}}>
      {showNoOrder ? (
        <NoOrder />
      ) : (
        <View style={styles.container}>
          <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
          <Header onBackPress={() => navigation.goBack()} title={'Orders'} />

          <ScrollView
            style={styles.content}
            showsVerticalScrollIndicator={false}>
            {/* {showNotification && (
              <ExportNotification onClose={() => setShowNotification(false)} />
            )} */}

            <View style={styles.searchContainer}>
              <View style={styles.searchBar}>
                <Image
                  source={require('../../../assets/images/ic_search_icon.png')}
                  style={{height: 20, width: 20}}
                />
                <TextInput
                  style={styles.searchInput}
                  placeholder="Search order ID, email, SKU..."
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  placeholderTextColor="#9CA3AF"
                />
              </View>
              <TouchableOpacity
                style={styles.filterButton}
                onPress={() => setOrderVisible(true)}>
                <Image
                  source={require('../../../assets/images/ic_filter_icon.png')}
                  style={{height: 48, width: 20}}
                  resizeMethod="contain"
                />
              </TouchableOpacity>
            </View>

            {!isConnected && <GenericNetworkConnectivityError />}

            <FlatList
              data={stats}
              renderItem={renderStatCard}
              keyExtractor={item => item.label}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.statsContainer}
            />

            <FlatList
              data={filteredOrders}
              renderItem={renderOrderCard}
              keyExtractor={item => item.id}
              contentContainerStyle={styles.ordersContainer}
              scrollEnabled={false}
            />
          </ScrollView>

          <OrderFilterModal
            isVisible={orderFilterVisible}
            onClose={() => setOrderVisible(false)}
            onApplyFilters={filters => console.log('Filters:', filters)}
          />

          <UpdateStatusModal
            isVisible={updateOrderVisible}
            onClose={() => setUpdateOrderVisible(false)}
          />
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#FFF'},
  content: {flex: 1},
  paytmIcon: {flexDirection: 'row'},
  dropdownIconNEW: {
    width: 12,
    height: 12,
    resizeMode: 'contain',
    tintColor: '#000',
  },
  productImg: {flex: 1, width: '100%', height: '100%', resizeMode: 'cover'},
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingTop: 16,
    gap: 12,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 48,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  searchInput: {flex: 1, fontSize: 14, color: '#1F2937'},
  filterButton: {
    width: 48,
    height: 48,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  statsContainer: {paddingHorizontal: 16, paddingTop: 16, gap: 12},
  statCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginRight: 6,
    minWidth: 130,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 16,
    color: '#3D3A3A',
    marginBottom: 8,
    fontWeight: 'bold',
  },
  statValueRow: {alignItems: 'center', gap: 5},
  statValue: {fontSize: 14, fontWeight: '100', color: '#1F2937'},
  statChange: {paddingHorizontal: 5, paddingVertical: 2, borderRadius: 6},
  statChangeText: {fontSize: 14, fontWeight: '600'},
  ordersContainer: {paddingHorizontal: 16, paddingTop: 16, paddingBottom: 100},
  cardContainerNEW: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 6,
    elevation: 1,
    borderColor: '#E0E0E0',
    borderWidth: 1,
  },
  headerRowNEW: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  orderIdTextNEW: {fontSize: 18, fontWeight: 'bold', color: '#333333'},
  headerRightNEW: {flexDirection: 'row', alignItems: 'center'},
  statusPillNEW: {
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginRight: 8,
  },
  statusTextNEW: {color: '#FFFFFF', fontWeight: '600', fontSize: 14},
  moreIconNEW: {fontSize: 20, color: '#999999'},
  detailRowNEW: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  detailColumnLeftNEW: {flex: 1, paddingRight: 10},
  detailColumnRightNEW: {flex: 1, alignItems: 'flex-end', paddingLeft: 10},
  detailItemRowNEW: {marginBottom: 4},
  detailItemRowRightNEW: {marginBottom: 4, alignItems: 'flex-end'},
  labelNEW: {fontSize: 14, color: '#757575'},
  labelNEW1: {fontSize: 14, color: '#757575', textAlign: 'right'},
  valueNEW: {fontSize: 14, color: '#333333', fontWeight: '500'},
  totalValueNEW: {fontSize: 18, fontWeight: 'bold', color: '#333333'},
  paymentValueNEW: {fontSize: 14, color: '#333333', fontWeight: 'bold'},
  promotionBadgeNEW: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginTop: 8,
    borderColor: '#43A3A3',
    backgroundColor: '#EDF7F6',
  },
  promotionTextNEW: {color: '#43A3A3', fontSize: 12, fontWeight: 'bold'},
  productImagesContainerNEW: {flexDirection: 'row', marginTop: 8},
  smallImagePlaceholderNEW: {
    width: 40,
    height: 40,
    borderRadius: 6,
    marginLeft: 4,
    borderWidth: 1,
    borderColor: '#FFFFFF',
  },
  actionRowNEW: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  updateStatusButtonNEW: {
    flex: 1,
    marginRight: 8,
    backgroundColor: '#FF6B35',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelOrderButtonNEW: {
    flex: 1,
    marginLeft: 8,
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  buttonTextPrimaryNEW: {color: '#FFFFFF', fontSize: 16, fontWeight: 'bold'},
  buttonTextSecondaryNEW: {color: '#333333', fontSize: 16, fontWeight: 'bold'},
  viewMoreButtonNEW: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 16,
  },
  viewMoreTextNEW: {color: '#757575', fontSize: 14, fontWeight: '500', flex: 1},
});

export default OrdersScreen;
