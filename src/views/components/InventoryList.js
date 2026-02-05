import {useNavigation} from '@react-navigation/native';
import React, {useState, useMemo, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  StatusBar,
  TextInput,
  FlatList,
  Alert,
} from 'react-native';
import useDashboard from '../../hooks/useDashboard';

import {SafeAreaView} from 'react-native-safe-area-context';
import Loader from './Loader';
import PaginationBar from './PaginationBar';
import {useTranslation} from 'react-i18next';

const InventoryListScreen = () => {
  const navigation = useNavigation();

  // 🗑️ COMMENTED OUT: External hook not accessible and not necessary for the data display requirement.
  // const {getCategory, isLoadingProducts} = useProductModal();

  const [searchQuery, setSearchQuery] = useState('');
  const [expandedItems, setExpandedItems] = useState(new Set());

  const {getInventoryList, isLoadingInventory, page, pageSize, setPage} =
    useDashboard();
  const inventoryItem = Array.isArray(getInventoryList?.items)
    ? getInventoryList?.items
    : [];
  const inventoryItems = Array.isArray(inventoryItem)
    ? inventoryItem?.[0]?.Inventory_Product_List?.ProductBasicFields ?? []
    : [];
  console.log('shrawan', inventoryItems);

  const [currentPage, setCurrentPage] = useState(
    getInventoryList?.pagination?.page || page,
  );
  const totalPages = getInventoryList?.pagination?.totalPages || pageSize;
  useEffect(() => {
    setCurrentPage(page); // hook page update hone par local state update
  }, [page]);

  const handlePrev = () => {
    if (page > 1) {
      setPage(prev => prev - 1);
    }
  };

  const handleNext = () => {
    if (page < totalPages) {
      setPage(prev => prev + 1);
    }
  };
  // --- Utility functions (Unchanged) ---
  const toggleExpanded = itemId => {
    setExpandedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(itemId)) {
        newSet.delete(itemId);
      } else {
        newSet.add(itemId);
      }
      return newSet;
    });
  };

  const handleEdit = itemId => {
    navigation.navigate('AddNewProduct');
  };

  const handleDelete = (itemId, itemName) => {
    Alert.alert(
      'Delete Item',
      `Are you sure you want to delete "${itemName}"?`,
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => console.log('Item deleted'),
        },
      ],
    );
  };

  const handleViewDetails = itemData => {
    // Pass the full dynamic data object
    navigation.navigate('InventoryScreen', {item: itemData});
  };

  const handleFilter = () => {
    Alert.alert('Filter', 'Filter functionality will be implemented here');
  };

  const handleMenu = () => {
    Alert.alert('Menu', 'Menu functionality will be implemented here');
  };

  const handleSearchImageClick = () => {
    Alert.alert('Searching here', `Search for the text ${searchQuery}`);
  };

  const renderInventoryCard = ({item}) => (
    <InventoryCard
      key={item.id}
      item={item}
      isExpanded={expandedItems.has(item.id)}
      onToggleExpand={() => toggleExpanded(item.id)}
      onEdit={() => handleEdit(item.id)}
      onDelete={() => handleDelete(item.id, item.product_name)}
      onViewDetails={() => handleViewDetails(item)}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      <Loader visible={isLoadingInventory} />
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View style={{flex: 1}}>
        {/* FlatList uses the filtered inventoryItems */}
        <FlatList
          data={inventoryItems}
          keyExtractor={item => item.id}
          renderItem={renderInventoryCard}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        />
      </View>
      <View>
        <PaginationBar
          currentPage={currentPage}
          totalPages={totalPages}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      </View>
    </SafeAreaView>
  );
};

// --- InventoryCard Component (Unchanged) ---

const InventoryCard = ({
  item,
  isExpanded,
  onToggleExpand,
  onEdit,
  onDelete,
  onViewDetails,
}) => {
  const {t} = useTranslation();
  return (
    <View style={styles.card}>
      {/* Card Header */}
      <View style={styles.cardHeader}>
        <Text style={styles.itemName}>{item.product_name}</Text>
        <Image
          style={styles.itemImage}
          resizeMode="contain"
          source={
            item?.product_image
              ? {uri: item.product_image}
              : 'https://dummyimage.com/300x300/cccccc/000000&text=No+Image'
          }
          //  source={require('../../assets/images/ic_maggi.png')}
        />
      </View>

      {/* Metrics Grid */}
      <View style={styles.metricsGrid}>
        <View style={styles.metricItem}>
          <Text style={styles.metricLabel}>{t('inventory.openStock')}</Text>
          <Text style={styles.metricValue}>{item.open_stock}</Text>
        </View>
        <View style={styles.metricItem}>
          <Text style={styles.metricLabel}>
            {t('inventory.remainingStock')}
          </Text>
          <Text style={styles.metricValue}>{item.rem_stock}</Text>
        </View>
        <View style={styles.metricItem}>
          <Text style={styles.metricLabel}>
            {t('inventory.thresholdValue')}
          </Text>
          <Text style={styles.metricValue}>{item.Theshold_Value}</Text>
        </View>
      </View>

      <View style={styles.metricsGrid}>
        <View style={styles.metricItem}>
          <Text style={styles.metricLabel}>{t('inventory.onTheWay')}</Text>
          <Text style={styles.metricValue}>{item.on_the_way}</Text>
        </View>
        <View style={styles.metricItem}>
          <Text style={styles.metricLabel}>{t('inventory.sellingPrice')}</Text>
          <Text style={styles.metricValue}>
            {t('inventory.currencyAED')} {item.sp}
          </Text>
        </View>
        <View style={styles.metricItem}>
          <Text style={styles.metricLabel}>{t('inventory.weight')}</Text>
          <Text style={styles.metricValue}>{item.weight}</Text>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={onEdit}
          activeOpacity={0.8}>
          <Image
            source={require('../../assets/images/ic_edit_button.png')}
            style={{width: 20, height: 20}}
            resizeMode="contain"
          />
          <Text style={styles.editButtonText}>{t('inventory.editItem')}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={onDelete}
          activeOpacity={0.8}>
          <Image
            source={require('../../assets/images/ic_delete_icon.png')}
            style={{width: 20, height: 20}}
            resizeMode="contain"
          />
          <Text style={styles.deleteButtonText}>
            {t('inventory.deleteItem')}
          </Text>
        </TouchableOpacity>
      </View>

      {/* View More Details Button */}
      <TouchableOpacity
        style={styles.viewMoreButton}
        onPress={onViewDetails}
        activeOpacity={0.8}>
        <Text style={styles.viewMoreText}>
          {t('inventory.viewMoreDetails')}
        </Text>
        <Image
          source={require('../../assets/images/ic_drop_down_white.png')}
          style={{width: 12, height: 11}}
          resizeMode="contain"
        />
      </TouchableOpacity>
    </View>
  );
};

// --- STYLES (Unchanged) ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  logo: {
    width: 80,
    height: 32,
  },

  menuButton: {
    padding: 8,
  },
  iconText: {
    fontSize: 20,
    color: '#111827',
  },

  searchInputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    height: 60,
  },

  scrollView: {
    flex: 1,
  },
  scrollContent: {
    marginTop: 10,
    padding: 1,
    gap: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  itemName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    flex: 1,
  },
  itemImage: {
    width: 60,
    height: 60,
    backgroundColor: '#FEF3C7',
    borderRadius: 8,
  },
  metricsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  metricItem: {
    flex: 1,
  },
  metricLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  metricValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
    marginBottom: 12,
  },
  editButton: {
    flex: 1,
    backgroundColor: '#FDB462',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    gap: 6,
  },
  editButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  deleteButton: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    gap: 6,
  },
  deleteButtonText: {
    color: '#111827',
    fontSize: 14,
    fontWeight: '600',
  },
  viewMoreButton: {
    backgroundColor: '#FF8C00',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 8,
    gap: 8,
  },
  viewMoreText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
});

export default InventoryListScreen;
