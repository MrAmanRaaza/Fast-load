import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Platform
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Fonts, Spacing, BorderRadius } from '../../constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useAppTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import AnimatedButton from '../../components/AnimatedButton';
import FadeInView from '../../components/FadeInView';
import { useToast } from '../../context/ToastContext';

const TRANSACTIONS = [
  { id: 'TXN001', label: 'Trip TP-5511 Advance', amount: '+₹9,250', date: 'Today', type: 'credit' },
  { id: 'TXN002', label: 'Trip TP-5498 Settlement', amount: '+₹6,200', date: 'Yesterday', type: 'credit' },
  { id: 'TXN003', label: 'Fuel Advance Deduction', amount: '-₹2,000', date: '7 Jun', type: 'debit' },
  { id: 'TXN004', label: 'Trip TP-5481 Settlement', amount: '+₹9,800', date: '5 Jun', type: 'credit' },
  { id: 'TXN005', label: 'Bank Transfer', amount: '-₹15,000', date: '4 Jun', type: 'debit' },
];

export default function DriverWallet() {
  const { theme } = useAppTheme();
  const { t } = useLanguage();
  const { showToast } = useToast();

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
          <Text style={[styles.pageTitle, { color: theme.text }]}>{t('walletBalance')}</Text>
          <View style={{ width: 24 }} />
        </View>

        <FadeInView style={{ flex: 1 }}>
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContainer}>
            {/* Balance Card */}
            <LinearGradient
              colors={['#1E3EF0', '#00D4AA']}
              start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
              style={styles.balanceCard}
            >
              <Text style={styles.balanceLabel}>{t('walletBalance')}</Text>
            <Text style={styles.balanceAmount}>₹23,450</Text>
            <View style={styles.balanceRow}>
              <View style={{ gap: 2 }}>
                <Text style={styles.balanceSub}>{t('thisMonth')}</Text>
                <Text style={styles.balanceSubVal}>₹28,400 earned</Text>
              </View>
              <View style={{ gap: 2 }}>
                <Text style={styles.balanceSub}>{t('pending')}</Text>
                <Text style={styles.balanceSubVal}>₹9,250</Text>
              </View>
            </View>
          </LinearGradient>

          {/* Action Row */}
          <View style={styles.actionRow}>
            {[
              { label: t('withdraw'), icon: 'business-outline' },
              { label: t('upiPay'), icon: 'phone-portrait-outline' },
              { label: t('request'), icon: 'cash-outline' },
              { label: t('history'), icon: 'time-outline' },
            ].map((a) => (
              <AnimatedButton key={a.label} style={styles.actionBtn} onPress={() => showToast(`${a.label} initiated / शुरू हुआ!`, 'success')}>
                <View style={[
                  styles.actionIconCircle, 
                  { 
                    backgroundColor: theme.cardBg,
                    borderColor: theme.cardBorder,
                  }
                ]}>
                  <Ionicons name={a.icon as any} size={22} color="#00D4AA" />
                </View>
                <Text style={[styles.actionLabel, { color: theme.textSecondary }]}>{a.label}</Text>
              </AnimatedButton>
            ))}
          </View>

          {/* Transactions Header */}
          <View style={styles.txnHeader}>
            <Text style={[styles.txnTitle, { color: theme.text }]}>{t('recentTransactions')}</Text>
            <AnimatedButton onPress={() => showToast("Showing all transactions / सभी लेनदेन दिख रहे हैं", "info")}>
              <Text style={styles.seeAll}>{t('seeAll')}</Text>
            </AnimatedButton>
          </View>

          {/* Transactions List */}
          <View style={styles.txnList}>
            {TRANSACTIONS.map((txn) => (
              <View key={txn.id} style={[
                styles.txnCard, 
                { 
                  backgroundColor: theme.cardBg,
                  borderColor: theme.cardBorder,
                }
              ]}>
                <View style={[
                  styles.txnIconCircle, 
                  { backgroundColor: txn.type === 'credit' ? '#2ECC7120' : '#E74C3C20' }
                ]}>
                  <Ionicons 
                    name={txn.type === 'credit' ? 'arrow-up-outline' : 'arrow-down-outline'} 
                    size={20} 
                    color={txn.type === 'credit' ? '#2ECC71' : '#E74C3C'} 
                  />
                </View>
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={[styles.txnLabelText, { color: theme.text }]}>{txn.label}</Text>
                  <Text style={[styles.txnDate, { color: theme.textSecondary }]}>{txn.date}</Text>
                </View>
                <Text style={[
                  styles.txnAmount, 
                  { color: txn.type === 'credit' ? '#2ECC71' : '#E74C3C' }
                ]}>
                  {txn.amount}
                </Text>
              </View>
            ))}
          </View>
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

  scrollContainer: {
    paddingBottom: 110,
  },

  balanceCard: {
    marginHorizontal: 20,
    marginTop: 10,
    borderRadius: 24, 
    padding: 24,
    ...Platform.select({
      ios: {
        shadowColor: '#1E3EF0',
        shadowOpacity: 0.2,
        shadowOffset: { width: 0, height: 8 },
        shadowRadius: 16,
      },
      android: {
        elevation: 4,
      },
      web: {
        boxShadow: '0px 8px 16px rgba(30, 62, 240, 0.2)',
      },
    }),
    marginBottom: 24,
  },
  balanceLabel: { color: 'rgba(255,255,255,0.75)', fontSize: 13, fontWeight: '600' },
  balanceAmount: {
    color: '#FFFFFF', fontSize: 36, fontWeight: '800', marginTop: 4,
  },
  balanceRow: {
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginTop: 20,
  },
  balanceSub: { color: 'rgba(255,255,255,0.7)', fontSize: 11, fontWeight: '600' },
  balanceSubVal: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 14, marginTop: 2 },

  actionRow: {
    flexDirection: 'row', 
    justifyContent: 'space-around',
    paddingHorizontal: 20, 
    marginBottom: 24,
  },
  actionBtn: { alignItems: 'center', gap: 8 },
  actionIconCircle: {
    width: 52, 
    height: 52, 
    borderRadius: 16,
    borderWidth: 1, 
    alignItems: 'center', 
    justifyContent: 'center',
  },
  actionLabel: { fontSize: 12, fontWeight: '700' },

  txnHeader: {
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    paddingHorizontal: 20, 
    marginBottom: 14,
  },
  txnTitle: { fontWeight: 'bold', fontSize: 16 },
  seeAll: { color: '#00D4AA', fontSize: 13, fontWeight: 'bold' },

  txnList: {
    paddingHorizontal: 20,
    gap: 10,
  },
  txnCard: {
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 12,
    borderRadius: 20,
    padding: 14,
    borderWidth: 1, 
  },
  txnIconCircle: {
    width: 40, 
    height: 40, 
    borderRadius: 12,
    alignItems: 'center', 
    justifyContent: 'center',
  },
  txnLabelText: { fontSize: 14, fontWeight: '700' },
  txnDate: { fontSize: 11, fontWeight: '600' },
  txnAmount: { fontWeight: 'bold', fontSize: 15 },
});
