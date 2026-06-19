import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Colors, Fonts, Spacing, BorderRadius } from '../../constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import AnimatedButton from '../../components/AnimatedButton';
import FadeInView from '../../components/FadeInView';
import { useToast } from '../../context/ToastContext';

const INITIAL_INVOICES = [
  { id: 'INV-10248', route: 'Pune → Ahmedabad', amount: '₹18,500', date: '9 Jun', status: 'Pending', statusColor: '#F39C12' },
  { id: 'INV-10244', route: 'Mumbai → Pune', amount: '₹6,200', date: '7 Jun', status: 'Approved', statusColor: '#2ECC71' },
  { id: 'INV-10239', route: 'Surat → Mumbai', amount: '₹9,800', date: '5 Jun', status: 'Settled', statusColor: '#00D4AA' },
  { id: 'INV-10230', route: 'Delhi → Jaipur', amount: '₹11,200', date: '2 Jun', status: 'Settled', statusColor: '#00D4AA' },
  { id: 'INV-10211', route: 'Hyderabad → Chennai', amount: '₹15,000', date: '29 May', status: 'Settled', statusColor: '#00D4AA' },
];

export default function ShipperInvoices() {
  const { theme } = useAppTheme();
  const { t } = useLanguage();
  const { showToast } = useToast();
  const [invoices, setInvoices] = useState(INITIAL_INVOICES);

  const handlePay = (id: string, amount: string) => {
    Alert.alert(
      'Settle Invoice',
      `Process digital payment of ${amount} for invoice ${id}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Pay Now',
          onPress: () => {
            setInvoices(prev =>
              prev.map(inv =>
                inv.id === id ? { ...inv, status: 'Settled', statusColor: '#00D4AA' } : inv
              )
            );
            showToast(`Invoice ${id} settled successfully!`, 'success');
          }
        }
      ]
    );
  };

  const pendingVal = invoices.some(i => i.status === 'Pending') ? '₹18.5K' : '₹0';
  const settledVal = invoices.some(i => i.status === 'Pending') ? '₹4.6L' : '₹4.8L';

  return (
    <View style={[styles.root, { backgroundColor: theme.isDark ? '#080A1A' : '#F5F6FA' }]}>
      {/* Background Gradients */}
      {theme.isDark && (
        <LinearGradient
          colors={['#080A1A', '#0D112B', '#151C55']}
          style={StyleSheet.absoluteFill}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />
      )}

      <SafeAreaView style={{ flex: 1 }}>
        {/* Header */}
        <View style={styles.headerBar}>
          <AnimatedButton 
            onPress={() => router.back()} 
            style={[
              styles.backBtn, 
              { 
                backgroundColor: theme.headerBtnBg,
                borderColor: theme.headerBtnBorder,
              }
            ]} 
          >
            <Ionicons name="arrow-back" size={24} color={theme.text} />
          </AnimatedButton>
          <Text style={[styles.pageTitle, { color: theme.text }]}>{t('invoices')}</Text>
          <View style={{ width: 24 }} />
        </View>

        {/* Invoice Summary */}
        <View style={[
          styles.summaryBar, 
          { 
            backgroundColor: theme.cardBg,
            borderColor: theme.cardBorder,
          }
        ]}>
          <View style={styles.summaryCol}>
            <Text style={[styles.summaryVal, { color: theme.text }]}>₹4.8L</Text>
            <Text style={[styles.summaryLbl, { color: theme.textSecondary }]}>{t('totalBilled')}</Text>
          </View>
          <View style={[styles.verticalDivider, { backgroundColor: theme.cardBorder }]} />
          <View style={styles.summaryCol}>
            <Text style={[styles.summaryVal, { color: '#F39C12' }]}>{pendingVal}</Text>
            <Text style={[styles.summaryLbl, { color: theme.textSecondary }]}>{t('pendingPay')}</Text>
          </View>
          <View style={[styles.verticalDivider, { backgroundColor: theme.cardBorder }]} />
          <View style={styles.summaryCol}>
            <Text style={[styles.summaryVal, { color: '#2ECC71' }]}>{settledVal}</Text>
            <Text style={[styles.summaryLbl, { color: theme.textSecondary }]}>{t('settled')}</Text>
          </View>
        </View>

        {/* Invoices list */}
        <FadeInView style={{ flex: 1 }}>
          <ScrollView 
            style={{ flex: 1 }} 
            contentContainerStyle={styles.scrollContainer}
            showsVerticalScrollIndicator={false}
          >
          {invoices.map((inv) => (
            <AnimatedButton
              key={inv.id}
              style={[
                styles.invCard, 
                { 
                  backgroundColor: theme.cardBg,
                  borderColor: theme.cardBorder,
                }
              ]}
              onPress={() => Alert.alert('Invoice Details', `${inv.id}\nRoute: ${inv.route}\nDate: ${inv.date}\nStatus: ${inv.status}\nAmount: ${inv.amount}`)}
              activeOpacity={0.8}
            >
              <View style={styles.invHeader}>
                <View style={{ flex: 1, gap: 4 }}>
                  <Text style={[styles.invId, { color: theme.textSecondary }]}>{inv.id}</Text>
                  <Text style={[styles.invRoute, { color: theme.text }]}>{inv.route}</Text>
                  <Text style={[styles.invDate, { color: theme.textSecondary }]}>{inv.date}</Text>
                </View>
                <View style={{ alignItems: 'flex-end', gap: 6 }}>
                  <View style={[styles.statusBadge, { backgroundColor: inv.statusColor + '20' }]}>
                    <Text style={[styles.statusText, { color: inv.statusColor }]}>
                      {inv.status === 'Pending' ? t('pending') : inv.status === 'Approved' ? t('approved') : t('settled')}
                    </Text>
                  </View>
                  <Text style={[styles.invAmount, { color: theme.text }]}>{inv.amount}</Text>
                </View>
              </View>

              {inv.status === 'Pending' && (
                <AnimatedButton 
                  onPress={() => handlePay(inv.id, inv.amount)}
                >
                  <LinearGradient
                    colors={['#1E3EF0', '#00D4AA']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.payBtn}
                  >
                    <Text style={styles.payBtnText}>{t('settleInvoiceNow')}</Text>
                  </LinearGradient>
                </AnimatedButton>
              )}
            </AnimatedButton>
          ))}
        </ScrollView>
      </FadeInView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  headerBar: {
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between',
    paddingHorizontal: 20, 
    paddingVertical: 14,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pageTitle: { 
    fontSize: 18, 
    fontWeight: 'bold', 
  },

  summaryBar: {
    flexDirection: 'row', 
    borderWidth: 1,
    marginHorizontal: 20, 
    borderRadius: 20,
    padding: 16, 
    marginBottom: 20,
  },
  summaryCol: { flex: 1, alignItems: 'center' },
  summaryVal: { fontWeight: 'bold', fontSize: 16 },
  summaryLbl: { fontSize: 12, marginTop: 2, fontWeight: '600' },
  verticalDivider: { width: 1 },

  scrollContainer: {
    paddingHorizontal: 20,
    paddingBottom: 110,
    gap: 12,
  },

  invCard: {
    borderWidth: 1, 
    borderRadius: 20,
    padding: 16, 
  },
  invHeader: { flexDirection: 'row', justifyContent: 'space-between' },
  invId: { fontSize: 12, fontWeight: '600' },
  invRoute: { fontWeight: 'bold', fontSize: 15 },
  invDate: { fontSize: 12, fontWeight: '600' },
  statusBadge: { borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 },
  statusText: { fontSize: 11, fontWeight: 'bold' },
  invAmount: { fontSize: 16, fontWeight: 'bold' },

  payBtn: { 
    marginTop: 14, 
    borderRadius: 12, 
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  payBtnText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 13 },
});
