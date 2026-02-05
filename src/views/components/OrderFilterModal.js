import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import Slider from '@react-native-community/slider';

const OrderFilterModal = ({isVisible, onClose, onApplyFilters}) => {
  const [status, setStatus] = useState('All');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [dateRange, setDateRange] = useState('Last 7 Days');
  const [priceRange, setPriceRange] = useState(250);
  const [refundStatus, setRefundStatus] = useState('Approved');
  const [includeAttachments, setIncludeAttachments] = useState(false);

  const handleApply = () => {
    // This data is sent to your API caller
    onApplyFilters({
      status,
      paymentMethod,
      dateRange,
      priceRange,
      refundStatus,
      includeAttachments,
    });
    onClose();
  };

  const handleReset = () => {
    setStatus('All');
    setPaymentMethod('');
    setPriceRange(250);
    setRefundStatus('Approved');
    setIncludeAttachments(false);
  };

  const renderRadio = (label, value) => (
    <TouchableOpacity
      style={styles.radioRow}
      onPress={() => setPaymentMethod(value)}>
      <View
        style={[
          styles.radioCircle,
          paymentMethod === value && styles.radioSelected,
        ]}
      />
      <Text style={styles.radioLabel}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <Modal visible={isVisible} animationType="slide" transparent={true}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          {/* 1. FIXED HEADER (Does not scroll) */}
          <View style={styles.header}>
            <View style={styles.handle} />
            <View style={styles.headerTitleRow}>
              <Text style={styles.headerTitle}>Filter Orders</Text>
              <TouchableOpacity onPress={onClose}>
                <Text style={styles.closeIcon}>✕</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* 2. SCROLLABLE BODY (Everything else scrolls) */}
          <ScrollView
            style={styles.scrollBody}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{paddingBottom: 40}} // Extra space at bottom
          >
            {/* Status Section */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Status</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.horizontalPillContainer}>
                {[
                  'All',
                  'Pending',
                  'Processing',
                  'Delivered',
                  'Cancelled',
                  'On Hold',
                ].map(item => (
                  <TouchableOpacity
                    key={item}
                    style={[styles.pill, status === item && styles.pillActive]}
                    onPress={() => setStatus(item)}>
                    <Text
                      style={[
                        styles.pillText,
                        status === item && styles.pillTextActive,
                      ]}>
                      {item}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            {/* Payment Method Section */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Payment Method</Text>
              <View style={styles.cardContainer}>
                {renderRadio('Credit Card', 'credit_card')}
                {renderRadio('PayPal', 'paypal')}
                {renderRadio('Bank Transfer', 'bank_transfer')}
                {renderRadio('Cash on Delivery', 'cod')}
              </View>
            </View>

            {/* Refund Status Section */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Refund Status</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.horizontalPillContainer}>
                {['Pending', 'Approved', 'Rejected', 'Refunded', 'Partial'].map(
                  item => (
                    <TouchableOpacity
                      key={item}
                      style={[
                        styles.pill,
                        refundStatus === item && styles.pillActive,
                      ]}
                      onPress={() => setRefundStatus(item)}>
                      <Text
                        style={[
                          styles.pillText,
                          refundStatus === item && styles.pillTextActive,
                        ]}>
                        {item}
                      </Text>
                    </TouchableOpacity>
                  ),
                )}
              </ScrollView>
            </View>

            {/* Price Range Section */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Price Range</Text>
              <View style={styles.cardContainer}>
                <Text style={styles.priceDisplay}>$0 - ${priceRange}</Text>
                <Slider
                  style={{width: '100%', height: 40}}
                  minimumValue={0}
                  maximumValue={1000}
                  step={10}
                  value={priceRange}
                  onValueChange={setPriceRange}
                  minimumTrackTintColor="#FF6B35"
                  thumbTintColor="#FF6B35"
                />
              </View>
            </View>

            {/* Attachments Toggle */}
            <TouchableOpacity
              style={styles.checkboxSection}
              onPress={() => setIncludeAttachments(!includeAttachments)}>
              <View
                style={[
                  styles.checkbox,
                  includeAttachments && styles.checkboxActive,
                ]}
              />
              <Text style={styles.checkboxLabel}>
                Include orders with attachments
              </Text>
            </TouchableOpacity>
          </ScrollView>

          {/* 3. FIXED FOOTER (Does not scroll) */}
          <View style={styles.footer}>
            <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
              <Text style={styles.resetText}>Reset All</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.applyButton} onPress={handleApply}>
              <Text style={styles.applyText}>Apply Filters</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    height: '85%', // Takes up 85% of screen height
    overflow: 'hidden',
  },
  header: {
    paddingTop: 12,
    paddingBottom: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  handle: {
    width: 50,
    height: 5,
    backgroundColor: '#E5E5E5',
    borderRadius: 10,
    marginBottom: 20,
  },
  headerTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',
  },
  headerTitle: {fontSize: 20, fontWeight: '800', color: '#1A1A1A'},
  closeIcon: {fontSize: 22, color: '#CCC'},
  scrollBody: {
    flex: 1, // Allow scrollview to take available space between header and footer
    padding: 20,
  },
  section: {marginBottom: 28},
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 15,
    marginLeft: 4,
  },
  horizontalPillContainer: {
    paddingRight: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  pill: {
    paddingVertical: 12,
    paddingHorizontal: 22,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    backgroundColor: '#F8F9FA',
    marginRight: 10,
  },
  pillActive: {
    backgroundColor: '#FF6B35',
    borderColor: '#FF6B35',
    elevation: 3, // Subtle shadow for active state
  },
  pillText: {color: '#777', fontSize: 14, fontWeight: '500'},
  pillTextActive: {color: '#FFF', fontWeight: '700'},
  cardContainer: {
    backgroundColor: '#FFF',
    borderRadius: 15,
    padding: 15,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  radioRow: {flexDirection: 'row', alignItems: 'center', paddingVertical: 10},
  radioCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#DDD',
    marginRight: 15,
  },
  radioSelected: {borderColor: '#FF6B35', backgroundColor: '#FF6B35'},
  radioLabel: {fontSize: 16, color: '#444'},
  priceDisplay: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FF6B35',
    textAlign: 'center',
    marginBottom: 10,
  },
  checkboxSection: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#FFF9F6',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#FFEFE7',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#FF6B35',
    borderRadius: 6,
    marginRight: 15,
  },
  checkboxActive: {backgroundColor: '#FF6B35'},
  checkboxLabel: {fontSize: 15, color: '#FF6B35', fontWeight: '600'},
  footer: {
    flexDirection: 'row',
    padding: 20,
    paddingBottom: 35, // Extra padding for iPhones with home bars
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    backgroundColor: '#FFF',
  },
  resetButton: {flex: 1, justifyContent: 'center', alignItems: 'center'},
  resetText: {color: '#999', fontWeight: '700', fontSize: 16},
  applyButton: {
    flex: 2,
    backgroundColor: '#FF6B35',
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#FF6B35',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  applyText: {color: '#FFF', fontWeight: '800', fontSize: 18},
});

export default OrderFilterModal;
