import {
  StyleSheet,
  Text,
  View,
  Image,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Modal,
  LogBox,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import BottomSheetFilter from './BottomSheetFilter';

const FilterIcon = require('../../../assets/filter_icon.png');
const ActiveFilterIcon = require('../../../assets/filter_fill.png');
import {useNavigation} from '@react-navigation/native';
import InventoryListScreen from '../../components/InventoryList';

import {FilterIconSvg, SearchIcon} from '../../../assets/startUpImg';
import Header from '../../components/Header';
import {SafeAreaView} from 'react-native-safe-area-context';
import permissions from '../../../config/permissions.json';
import NoPermissionView from '../../components/NoPermissionView';
import {useTranslation} from 'react-i18next';
import PaginationBar from '../../components/PaginationBar';

const AllProducts = () => {
  const {t} = useTranslation();
  // const permis = permissions.academia.allproducts;

  // 1. STATE: Create state to control Modal visibility
  const [isFilterVisible, setIsFilterVisible] = useState(false);
  // Functions to handle the modal lifecycle
  const openFilters = () => setIsFilterVisible(true);
  const closeFilters = () => setIsFilterVisible(false);
  const navigation = useNavigation();

  // if (!permis) {
  //   return (
  //     <SafeAreaView style={styles.container}>
  //       {/* 1. Header (Fixed at the top) */}
  //       <Header
  //         title={t('inventory.allProducts')}
  //         onBackPress={() => navigation.goBack()}
  //       />
  //       <NoPermissionView />
  //     </SafeAreaView>
  //   );
  // }
  return (
    <SafeAreaView style={styles.containermain}>
      <Header
        title={t('inventory.allProducts')}
        onBackPress={() => navigation.goBack()}
      />

      <SafeAreaView style={styles.container}>
        {/* Search */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBox}>
            <SearchIcon style={styles.searchImage} />
            <TextInput
              placeholder={t('inventory.searchPlaceholder')}
              placeholderTextColor="#888"
              style={styles.searchInput}
            />
          </View>
          <TouchableOpacity onPress={openFilters} style={{padding: 1}}>
            <FilterIconSvg
              source={isFilterVisible ? ActiveFilterIcon : FilterIcon}
              style={styles.filterImage}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>

        <BottomSheetFilter isVisible={isFilterVisible} onClose={closeFilters} />

        <ScrollView contentContainerStyle={{paddingBottom: 100}}>
          <InventoryListScreen />
        </ScrollView>
      </SafeAreaView>
    </SafeAreaView>
  );
};

export default AllProducts;

const styles = StyleSheet.create({
  containermain: {flex: 1, backgroundColor: '#fff'},
  container: {flex: 1, backgroundColor: '#fff', paddingHorizontal: 16},
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 12,
  },
  logoText: {fontWeight: '700', fontSize: 18, color: '#000'},
  logoImage: {width: 100, height: 50, marginBottom: 5},
  filterImage: {width: 50, height: 50, marginStart: 5, marginTop: 5},
  searchImage: {width: 25, height: 25, marginStart: 5},
  draImage: {width: 25, height: 50, marginBottom: 5},
  uploadImage: {width: 15, height: 15},
  discountImage: {width: 15, height: 15},
  arrowImage: {width: 15, height: 15, marginStart: 25, marginTop: 3},

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: '20',
    marginBottom: 12,
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffff',
    padding: 1,
    borderRadius: 8,
    borderColor: '#D7D7D7',
    borderWidth: 1,
    paddingHorizontal: 10,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    color: '#000',
    fontFamily: 'Roboto',
    fontWeight: 500,
    fontSize: 12,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginVertical: 10,
    color: '#000',
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 6,
  },
  card: {
    width: '48%',
    backgroundColor: '#fff7f0',
    borderColor: '#FF8719',
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
  },
  cardTitle: {
    fontSize: 13,
    color: '#FF7A00',
    fontFamily: 'Roboto',
    fontWeight: 600,
  },
  card2Title: {
    fontSize: 13,
    color: '#D24648',
    fontFamily: 'Roboto',
    fontWeight: 600,
  },
  cardValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
    marginVertical: 4,
  },
  cardSub: {
    fontSize: 10,
    color: '#5F6368',
    fontFamily: 'Roboto',
    fontWeight: 500,
  },

  orangeBtn: {
    backgroundColor: '#FF8719',
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  orangeBtnLight: {
    backgroundColor: '#FF8719',
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  uploadBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFAF66',
    padding: 18,
    borderRadius: 10,
    marginTop: 30,
  },
  btnText: {color: '#fff', fontWeight: '700', fontSize: 14},

  dealCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFAF5',
    padding: 18,
    borderRadius: 10,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#E2E2E2',
  },
  dealText: {fontWeight: '700', color: '#000', marginStart: 10},
});
