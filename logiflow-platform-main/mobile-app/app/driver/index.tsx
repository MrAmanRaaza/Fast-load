import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Dimensions, Platform
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Fonts, Spacing, BorderRadius } from '../../constants/theme';
import { useAppTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import LanguagePicker from '../../components/LanguagePicker';
import AnimatedButton from '../../components/AnimatedButton';
import FadeInView from '../../components/FadeInView';
import { useToast } from '../../context/ToastContext';

const { width } = Dimensions.get('window');

export default function DriverDashboard() {
  const { theme, toggleTheme } = useAppTheme();
  const [online, setOnline] = useState(true);
  const { t } = useLanguage();
  const { showToast } = useToast();

  return (
    <View style={[styles.root, { backgroundColor: theme.isDark ? '#080A1A' : '#F5F6FA' }]}>
      {/* Background Gradients (rendered only in Dark mode for maximum aesthetics) */}
      {theme.isDark && (
        <>
          <LinearGradient
            colors={['#080A1A', '#0D112B', '#151C55']}
            style={StyleSheet.absoluteFill}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />
          <View style={styles.glowCircle1} />
          <View style={styles.glowCircle2} />
        </>
      )}

      <SafeAreaView style={styles.safe}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <AnimatedButton 
              onPress={() => router.replace('/portal-select')} 
              style={[
                styles.backBtn, 
                { 
                  backgroundColor: theme.headerBtnBg,
                  borderColor: theme.headerBtnBorder,
                }
              ]} 
            >
              <Ionicons name="arrow-back" size={20} color={theme.text} />
            </AnimatedButton>

            <View style={[
              styles.avatar, 
              { 
                backgroundColor: theme.pillBg,
                borderColor: theme.cardBorder,
              }
            ]}>
              <Text style={[styles.avatarText, { color: theme.text }]}>RK</Text>
            </View>
            <View>
              <Text style={[styles.welcomeText, { color: theme.textSecondary }]}>{t('welcomeBack')}</Text>
              <Text style={[styles.driverName, { color: theme.text }]}>Rajesh Kumar</Text>
            </View>
          </View>
          
          <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
            <LanguagePicker />
            {/* Theme Toggle Button */}
            <AnimatedButton 
              style={[
                styles.themeToggleBtn, 
                { 
                  backgroundColor: theme.headerBtnBg,
                  borderColor: theme.headerBtnBorder,
                }
              ]} 
              onPress={() => {
                toggleTheme();
                showToast(theme.isDark ? "Light Mode Active" : "Dark Mode Active", "info");
              }}
            >
              <Ionicons 
                name={theme.isDark ? 'sunny-outline' : 'moon-outline'} 
                size={20} 
                color={theme.isDark ? '#00D4AA' : '#1E3EF0'} 
              />
            </AnimatedButton>

            <AnimatedButton 
              style={[styles.onlineBadge, online ? styles.onlineBadgeActive : styles.onlineBadgeInactive]}
              onPress={() => {
                const nextOnline = !online;
                setOnline(nextOnline);
                showToast(nextOnline ? "Status: Online / चालू" : "Status: Offline / बंद", nextOnline ? "success" : "info");
              }}
            >
              <View style={[styles.onlineDot, { backgroundColor: online ? '#00D4AA' : '#8E94A3' }]} />
              <Text style={[styles.onlineText, { color: online ? '#FFFFFF' : '#8E94A3' }]}>
                {online ? t('online') : t('offline')}
              </Text>
            </AnimatedButton>
          </View>
        </View>

        <FadeInView style={{ flex: 1 }}>
          <ScrollView 
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
          {/* Earnings & Performance Grid */}
          <View style={styles.earningsGrid}>
            {[
              { label: t('earnings'), val: '₹4,850', icon: 'cash-outline', color: '#00D4AA' },
              { label: t('activeLoad'), val: '12', icon: 'briefcase-outline', color: theme.text },
              { label: t('rating'), val: '4.8★', icon: 'star-outline', color: '#F39C12' },
              { label: t('tripsCompleted'), val: '1,248', icon: 'cube-outline', color: '#1E3EF0' },
            ].map((item) => (
              <View key={item.label} style={[
                styles.earningsCard, 
                { 
                  backgroundColor: theme.cardBg,
                  borderColor: theme.cardBorder,
                }
              ]}>
                <View style={[styles.cardHeaderIcon, { backgroundColor: item.color + '15' }]}>
                  <Ionicons name={item.icon as any} size={18} color={item.color} />
                </View>
                <Text style={[styles.cardVal, { color: theme.text }]}>{item.val}</Text>
                <Text style={[styles.cardLbl, { color: theme.textSecondary }]}>{item.label}</Text>
              </View>
            ))}
          </View>

          {/* Active Trip Card */}
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>{t('activeLoad')}</Text>
          <View style={[
            styles.tripProgressCard, 
            { 
              backgroundColor: theme.isDark ? 'rgba(255, 255, 255, 0.05)' : '#FFFFFF',
              borderColor: theme.cardBorder,
            }
          ]}>
            <View style={styles.tripRow}>
              <View style={{ flex: 1, gap: 4 }}>
                <Text style={[styles.tripIdText, { color: theme.textSecondary }]}>TRIP ID: TP-5511</Text>
                <Text style={[styles.tripRouteText, { color: theme.text }]}>Pune → Ahmedabad</Text>
                <Text style={[styles.tripDateText, { color: theme.textSecondary }]}>Started 9 Jun · 660 km total</Text>
              </View>
              <View style={styles.activeLabelBadge}>
                <Text style={styles.activeLabelText}>{t('inTransit')}</Text>
              </View>
            </View>

            {/* Custom Glowing Progress Indicator */}
            <View style={styles.progressSection}>
              <View style={[styles.progressBarBg, { backgroundColor: theme.isDark ? 'rgba(255, 255, 255, 0.08)' : '#F0F1F6' }]}>
                <LinearGradient
                  colors={['#1E3EF0', '#00D4AA']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={[styles.progressBarFill, { width: '68%' }]}
                />
              </View>
              <View style={styles.progressLabels}>
                <Text style={styles.progressPercentText}>68% {t('completedStatus')}</Text>
                <Text style={[styles.progressDistText, { color: theme.textSecondary }]}>180 km {t('remaining')}</Text>
              </View>
            </View>

            {/* Action Buttons */}
            <View style={styles.actionButtonRow}>
              <AnimatedButton 
                style={styles.navigateBtn} 
                onPress={() => router.push('/driver/navigate')}
              >
                <Ionicons name="map-outline" size={18} color="#FFFFFF" />
                <Text style={styles.btnText}>{t('navigation')}</Text>
              </AnimatedButton>

              <AnimatedButton 
                style={[
                  styles.uploadBtn, 
                  { 
                    backgroundColor: theme.isDark ? 'rgba(0, 212, 170, 0.1)' : '#E8FDF9',
                    borderColor: 'rgba(0, 212, 170, 0.3)',
                  }
                ]}
                onPress={() => router.push('/driver/navigate')}
              >
                <Ionicons name="camera-outline" size={18} color="#00D4AA" />
                <Text style={[styles.btnText, { color: '#00D4AA' }]}>{t('uploadPod')}</Text>
              </AnimatedButton>
            </View>
          </View>

          {/* Upcoming Trips */}
          <View style={styles.upcomingHeader}>
            <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>{t('myTrips')}</Text>
            <AnimatedButton onPress={() => router.push('/driver/trips')}>
              <Text style={styles.seeAllText}>{t('seeAll')}</Text>
            </AnimatedButton>
          </View>

          <View style={styles.upcomingList}>
            {[
              { id: 'TP-5601', route: 'Ahmedabad → Mumbai', date: '12 Jun', fare: '₹14,500', cap: '20 Tons' },
              { id: 'TP-5622', route: 'Mumbai → Pune', date: '15 Jun', fare: '₹6,800', cap: '18 Tons' },
            ].map((trip) => (
              <AnimatedButton 
                key={trip.id} 
                style={[
                  styles.upcomingCard, 
                  { 
                    backgroundColor: theme.cardBg,
                    borderColor: theme.cardBorder,
                  }
                ]}
                onPress={() => router.push('/driver/trips')}
              >
                <View style={{ flex: 1, gap: 4 }}>
                  <Text style={[styles.upcomingId, { color: theme.textSecondary }]}>{trip.id} · {trip.date}</Text>
                  <Text style={[styles.upcomingRoute, { color: theme.text }]}>{trip.route}</Text>
                  <Text style={[styles.upcomingCap, { color: theme.textSecondary }]}>{trip.cap}</Text>
                </View>
                <View style={{ alignItems: 'flex-end', gap: 6 }}>
                  <Text style={[styles.upcomingFare, { color: theme.text }]}>{trip.fare}</Text>
                  <View style={[
                    styles.acceptBadge, 
                    { 
                      backgroundColor: theme.pillBg,
                      borderColor: theme.cardBorder,
                    }
                  ]}>
                    <Text style={[styles.acceptText, { color: theme.text }]}>{t('assignedStatus')}</Text>
                  </View>
                </View>
              </AnimatedButton>
            ))}
          </View>
          </ScrollView>
        </FadeInView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, position: 'relative' },
  safe: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 110, paddingTop: 10 },

  glowCircle1: {
    position: 'absolute',
    top: -50,
    right: -50,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: '#1E3EF0',
    opacity: 0.15,
  },
  glowCircle2: {
    position: 'absolute',
    bottom: '30%',
    left: -60,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#00D4AA',
    opacity: 0.1,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  welcomeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  driverName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  themeToggleBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  onlineBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    borderWidth: 1,
  },
  onlineBadgeActive: {
    backgroundColor: 'rgba(0, 212, 170, 0.1)',
    borderColor: '#00D4AA',
  },
  onlineBadgeInactive: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  onlineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  onlineText: {
    fontSize: 12,
    fontWeight: '700',
  },

  earningsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginVertical: 16,
  },
  earningsCard: {
    width: (width - 52) / 2,
    borderWidth: 1,
    borderRadius: 20,
    padding: 16,
    gap: 6,
  },
  cardHeaderIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardVal: {
    fontSize: 20,
    fontWeight: '800',
  },
  cardLbl: {
    fontSize: 12,
    fontWeight: '600',
  },

  sectionTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginTop: 10,
    marginBottom: 14,
  },

  tripProgressCard: {
    borderWidth: 1,
    borderRadius: 24,
    padding: 20,
    marginBottom: 20,
    ...Platform.select({
      ios: {
        shadowColor: '#1E3EF0',
        shadowOpacity: 0.03,
        shadowOffset: { width: 0, height: 10 },
        shadowRadius: 20,
      },
      android: {
        elevation: 2,
      },
      web: {
        boxShadow: '0px 10px 20px rgba(30, 62, 240, 0.03)',
      },
    }),
  },
  tripRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  tripIdText: {
    fontSize: 12,
    fontWeight: '600',
  },
  tripRouteText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 2,
  },
  tripDateText: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 1,
  },
  activeLabelBadge: {
    backgroundColor: 'rgba(30, 62, 240, 0.15)',
    borderWidth: 1,
    borderColor: '#1E3EF0',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  activeLabelText: {
    color: '#1E3EF0',
    fontSize: 10,
    fontWeight: '700',
  },

  progressSection: {
    marginVertical: 18,
    gap: 8,
  },
  progressBarBg: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressPercentText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#00D4AA',
  },
  progressDistText: {
    fontSize: 12,
    fontWeight: '600',
  },

  actionButtonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  navigateBtn: {
    flex: 1.2,
    backgroundColor: '#1E3EF0',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    height: 48,
    borderRadius: 14,
  },
  uploadBtn: {
    flex: 1,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    height: 48,
    borderRadius: 14,
  },
  btnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: 'bold',
  },

  upcomingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  seeAllText: {
    color: '#00D4AA',
    fontSize: 13,
    fontWeight: '700',
  },

  upcomingList: {
    gap: 10,
    marginTop: 4,
  },
  upcomingCard: {
    borderWidth: 1,
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  upcomingId: {
    fontSize: 12,
    fontWeight: '600',
  },
  upcomingRoute: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  upcomingCap: {
    fontSize: 12,
    fontWeight: '600',
  },
  upcomingFare: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  acceptBadge: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  acceptText: {
    fontSize: 10,
    fontWeight: '700',
  },
});
