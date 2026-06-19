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
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import AnimatedButton from '../../components/AnimatedButton';
import FadeInView from '../../components/FadeInView';
import { useToast } from '../../context/ToastContext';

export default function DriverProfile() {
  const { theme } = useAppTheme();
  const { logout } = useAuth();
  const { t } = useLanguage();
  const { showToast } = useToast();

  const menuItems = [
    { icon: 'document-text-outline', label: t('myDocuments'), sub: t('licenseRcInsurance') },
    { icon: 'bus-outline', label: t('myTruck'), sub: 'MH 12 AB 5678 · 22T' },
    { icon: 'star-outline', label: t('ratingsReviews'), sub: `4.8 ★ · 1,248 ${t('myTrips')}` },
    { icon: 'chatbox-ellipses-outline', label: t('supportChat'), sub: t('help247') },
    { icon: 'notifications-outline', label: t('notifications'), sub: t('manageAlerts') },
    { icon: 'lock-closed-outline', label: t('privacySecurity'), sub: t('password2fa') },
    { icon: 'help-circle-outline', label: t('helpCenter'), sub: t('faqsGuides') },
    { icon: 'log-out-outline', label: t('signOut'), sub: '', isDanger: true },
  ];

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
          <Text style={[styles.pageTitle, { color: theme.text }]}>{t('profile')}</Text>
          <View style={{ width: 24 }} />
        </View>

        <FadeInView style={{ flex: 1 }}>
          <ScrollView 
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContainer}
          >
          {/* Profile Header Banner */}
          <LinearGradient
            colors={['#1E3EF0', '#00D4AA']}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
            style={styles.profileBanner}
          >
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>RK</Text>
            </View>
            <Text style={styles.profileName}>Rajesh Kumar</Text>
            <Text style={styles.profileSub}>Driver ID: DRV-10248 · {t('approved')} ✅</Text>
            <View style={styles.badgeRow}>
              <View style={styles.badge}><Text style={styles.badgeText}>⭐ 4.8</Text></View>
              <View style={styles.badge}><Text style={styles.badgeText}>🚛 1,248 {t('myTrips')}</Text></View>
              <View style={styles.badge}><Text style={styles.badgeText}>🏆 {t('topDriver')}</Text></View>
            </View>
          </LinearGradient>

          {/* Menu Items */}
          <View style={styles.menuList}>
            {menuItems.map((item, idx) => (
              <AnimatedButton
                key={item.label}
                style={[
                  styles.menuItem, 
                  { 
                    backgroundColor: theme.cardBg,
                    borderColor: theme.cardBorder,
                  },
                  item.isDanger && styles.menuItemDanger
                ]}
                onPress={() => {
                  if (item.isDanger) {
                    logout();
                    router.replace('/');
                  } else {
                    showToast(`${item.label} opened`, 'info');
                  }
                }}
              >
                <View style={[
                  styles.menuIconContainer, 
                  item.isDanger ? styles.menuIconDangerBg : [styles.menuIconDefaultBg, { backgroundColor: theme.pillBg }]
                ]}>
                  <Ionicons 
                    name={item.icon as any} 
                    size={20} 
                    color={item.isDanger ? '#E74C3C' : '#00D4AA'} 
                  />
                </View>
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={[
                    styles.menuLabel, 
                    item.isDanger ? styles.menuLabelDanger : { color: theme.text }
                  ]}>
                    {item.label}
                  </Text>
                  {item.sub ? <Text style={[styles.menuSub, { color: theme.textSecondary }]}>{item.sub}</Text> : null}
                </View>
                {!item.isDanger && <Ionicons name="chevron-forward" size={16} color={theme.textSecondary} />}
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

  profileBanner: {
    padding: 24, 
    alignItems: 'center',
    borderRadius: 24,
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 24,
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
  },
  avatar: {
    width: 76, 
    height: 76, 
    borderRadius: 38,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center', 
    justifyContent: 'center',
    borderWidth: 2, 
    borderColor: '#FFFFFF',
    marginBottom: 12,
  },
  avatarText: { color: '#FFFFFF', fontSize: 24, fontWeight: 'bold' },
  profileName: { color: '#FFFFFF', fontSize: 20, fontWeight: 'bold' },
  profileSub: { color: 'rgba(255,255,255,0.8)', fontSize: 12, marginTop: 4, fontWeight: '600' },
  badgeRow: { flexDirection: 'row', gap: 8, marginTop: 16 },
  badge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 12, 
    paddingHorizontal: 12, 
    paddingVertical: 5,
  },
  badgeText: { color: '#FFFFFF', fontSize: 11, fontWeight: 'bold' },

  menuList: { 
    paddingHorizontal: 20, 
    gap: 12,
  },
  menuItem: {
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 12,
    borderRadius: 20,
    padding: 14, 
    borderWidth: 1, 
  },
  menuItemDanger: { 
    borderColor: '#E74C3C30',
  },
  menuIconContainer: {
    width: 40, 
    height: 40, 
    borderRadius: 12,
    alignItems: 'center', 
    justifyContent: 'center',
  },
  menuIconDefaultBg: {
  },
  menuIconDangerBg: {
    backgroundColor: '#FFF1F0',
  },
  menuLabel: { 
    fontWeight: '700', 
    fontSize: 14,
  },
  menuLabelDanger: { 
    color: '#E74C3C',
  },
  menuSub: { 
    fontSize: 11, 
    fontWeight: '600',
    marginTop: 2,
  },
});
