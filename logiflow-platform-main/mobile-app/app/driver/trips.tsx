import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert,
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

const TRIPS = [
  { id: 'TP-5511', route: 'Pune → Ahmedabad', date: '9 Jun', status: 'Active', statusColor: '#00D4AA', fare: '₹18,500', progress: 68 },
  { id: 'TP-5498', route: 'Mumbai → Pune', date: '7 Jun', status: 'Completed', statusColor: '#2ECC71', fare: '₹6,200', progress: 100 },
  { id: 'TP-5481', route: 'Surat → Mumbai', date: '5 Jun', status: 'Completed', statusColor: '#2ECC71', fare: '₹9,800', progress: 100 },
  { id: 'TP-5470', route: 'Delhi → Jaipur', date: '2 Jun', status: 'Completed', statusColor: '#2ECC71', fare: '₹11,200', progress: 100 },
  { id: 'TP-5455', route: 'Hyderabad → Chennai', date: '29 May', status: 'Completed', statusColor: '#2ECC71', fare: '₹15,000', progress: 100 },
];

export default function DriverTrips() {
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
          <Text style={[styles.pageTitle, { color: theme.text }]}>{t('myTrips')}</Text>
          <AnimatedButton
            style={[
              styles.filterBtn, 
              { 
                backgroundColor: theme.headerBtnBg,
                borderColor: theme.headerBtnBorder,
              }
            ]}
            onPress={() => showToast("Filtering options opened", "info")}
          >
            <Ionicons name="options-outline" size={20} color={theme.text} />
          </AnimatedButton>
        </View>

        {/* Summary */}
        <View style={styles.summaryRow}>
          {[
            { label: t('totalJobs'), value: '1,248', color: '#00D4AA' },
            { label: t('thisMonth'), value: '24', color: '#F39C12' },
            { label: t('earned'), value: '₹28.4K', color: '#2ECC71' },
          ].map((s) => (
            <View key={s.label} style={[
              styles.summaryCard, 
              { 
                backgroundColor: theme.cardBg,
                borderColor: theme.cardBorder,
              }
            ]}>
              <Text style={[styles.summaryValue, { color: s.color }]}>{s.value}</Text>
              <Text style={[styles.summaryLabel, { color: theme.textSecondary }]}>{s.label}</Text>
            </View>
          ))}
        </View>

        <FadeInView style={{ flex: 1 }}>
          <ScrollView 
            style={{ flex: 1 }} 
            contentContainerStyle={styles.scrollContainer}
            showsVerticalScrollIndicator={false}
          >
          {TRIPS.map((trip) => (
            <AnimatedButton
              key={trip.id}
              style={[
                styles.tripCard, 
                { 
                  backgroundColor: theme.cardBg,
                  borderColor: theme.cardBorder,
                }
              ]}
              onPress={() => showToast(`Trip ${trip.id} Details: ${trip.route}`, 'info')}
            >
              <View style={styles.tripTop}>
                <View style={{ flex: 1, gap: 4 }}>
                  <Text style={[styles.tripId, { color: theme.textSecondary }]}>{trip.id}</Text>
                  <Text style={[styles.tripRoute, { color: theme.text }]}>{trip.route}</Text>
                  <Text style={[styles.tripDate, { color: theme.textSecondary }]}>{trip.date}</Text>
                </View>
                <View style={{ alignItems: 'flex-end', gap: 6 }}>
                  <View style={[styles.statusBadge, { backgroundColor: trip.statusColor + '20' }]}>
                    <Text style={[styles.statusText, { color: trip.statusColor }]}>
                      {trip.status === 'Active' ? t('activeStatus') : t('completedStatus')}
                    </Text>
                  </View>
                  <Text style={[styles.tripFare, { color: theme.text }]}>{trip.fare}</Text>
                </View>
              </View>
              {trip.progress < 100 && (
                <View style={[styles.progressBg, { backgroundColor: theme.isDark ? 'rgba(255,255,255,0.08)' : '#F0F1F6' }]}>
                  <LinearGradient
                    colors={['#1E3EF0', '#00D4AA']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={[styles.progressFill, { width: `${trip.progress}%` }]}
                  />
                </View>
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
  filterBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },

  summaryRow: {
    flexDirection: 'row', 
    gap: 12, 
    paddingHorizontal: 20, 
    marginBottom: 16,
  },
  summaryCard: {
    flex: 1, 
    borderRadius: 20,
    padding: 16, 
    borderWidth: 1, 
    alignItems: 'center',
    gap: 4,
  },
  summaryValue: { fontSize: 16, fontWeight: 'bold' },
  summaryLabel: { fontSize: 12, fontWeight: '600' },

  scrollContainer: {
    paddingHorizontal: 20,
    paddingBottom: 110,
    gap: 12,
  },

  tripCard: {
    borderRadius: 20,
    padding: 16, 
    borderWidth: 1, 
  },
  tripTop: { flexDirection: 'row', justifyContent: 'space-between' },
  tripId: { fontSize: 12, fontWeight: '600' },
  tripRoute: { fontWeight: 'bold', fontSize: 15 },
  tripDate: { fontSize: 12, fontWeight: '600' },
  statusBadge: { borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 },
  statusText: { fontSize: 11, fontWeight: 'bold' },
  tripFare: { fontWeight: 'bold', fontSize: 15 },
  progressBg: {
    height: 6, 
    borderRadius: 3,
    overflow: 'hidden', 
    marginTop: 14,
  },
  progressFill: { height: '100%', borderRadius: 3 },
});
