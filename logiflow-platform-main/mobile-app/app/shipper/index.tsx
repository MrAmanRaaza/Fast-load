import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Dimensions, TextInput, Platform
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Colors, Fonts, Spacing, BorderRadius } from '../../constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import LanguagePicker from '../../components/LanguagePicker';
import AnimatedButton from '../../components/AnimatedButton';
import FadeInView from '../../components/FadeInView';

const { width } = Dimensions.get('window');

const VEHICLE_CATEGORIES = [
  { id: 'mini', label: 'Mini Truck', icon: 'car-outline' },
  { id: 'open', label: 'Open Body', icon: 'bus-outline' },
  { id: 'container', label: 'Container', icon: 'cube-outline' },
  { id: 'trailer', label: 'Trailer', icon: 'train-outline' },
];

export default function ShipperHome() {
  const { theme, toggleTheme } = useAppTheme();
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('open');
  const [fromLocation, setFromLocation] = useState('PITX');
  const [fromSub, setFromSub] = useState('Parañaque City');
  const [toLocation, setToLocation] = useState('Cubao');
  const [toSub, setToSub] = useState('Quezon City');
  const [departingDate, setDepartingDate] = useState('Select Date');
  const [weight, setWeight] = useState('10 Tons');

  const handleSwap = () => {
    const tempMain = fromLocation;
    const tempSub = fromSub;
    setFromLocation(toLocation);
    setFromSub(toSub);
    setToLocation(tempMain);
    setToSub(tempSub);
  };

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
        <FadeInView style={{ flex: 1 }}>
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

            <LinearGradient
              colors={['#1E3EF0', '#00D4AA']}
              style={styles.avatar}
            >
              <Ionicons name="person" size={20} color="#FFFFFF" />
            </LinearGradient>
            <View style={styles.balanceContainer}>
              <Text style={[styles.balanceValue, { color: theme.text }]}>₹15,000.00</Text>
              <Text style={[styles.balanceLabel, { color: theme.textSecondary }]}>{t('topUpWallet')}</Text>
            </View>
          </View>
          
          <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
            <LanguagePicker />
            
            {/* Theme Toggle Button */}
            <AnimatedButton 
              style={[
                styles.headerBtn, 
                { 
                  backgroundColor: theme.headerBtnBg,
                  borderColor: theme.headerBtnBorder,
                }
              ]} 
              onPress={toggleTheme}
            >
              <Ionicons 
                name={theme.isDark ? 'sunny-outline' : 'moon-outline'} 
                size={22} 
                color={theme.isDark ? '#00D4AA' : '#1E3EF0'} 
              />
            </AnimatedButton>

            <AnimatedButton 
              style={[
                styles.headerBtn, 
                { 
                  backgroundColor: theme.headerBtnBg,
                  borderColor: theme.headerBtnBorder,
                }
              ]}
              onPress={() => {}}
            >
              <Ionicons name="notifications-outline" size={22} color={theme.text} />
              <View style={styles.notificationBadge} />
            </AnimatedButton>
          </View>
        </View>

        <ScrollView 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Greeting */}
          <View style={styles.greetingSection}>
            <Text style={[styles.greetingText, { color: theme.textSecondary }]}>{t('welcomeBack')} Reliance Retail,</Text>
            <Text style={[styles.greetingTitle, { color: theme.text }]}>{t('whereToShip')}</Text>
          </View>

          {/* Search bar */}
          <View style={[
            styles.searchBarWrapper, 
            { 
              backgroundColor: theme.cardBg,
              borderColor: theme.cardBorder,
            }
          ]}>
            <Ionicons name="search-outline" size={20} color={theme.textSecondary} style={styles.searchIcon} />
            <TextInput 
              style={[styles.searchInput, { color: theme.text }]}
              placeholder={t('searchPlaceholder')}
              placeholderTextColor={theme.textSecondary}
            />
            <View style={styles.mapBadge}>
              <Ionicons name="map-outline" size={16} color="#00D4AA" />
            </View>
          </View>

          {/* Horizontal Vehicle Selection */}
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesRow}
          >
            {VEHICLE_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <AnimatedButton
                  key={cat.id}
                  style={styles.categoryCard}
                  onPress={() => setSelectedCategory(cat.id)}
                >
                  {isActive ? (
                    <LinearGradient
                      colors={['#1E3EF0', '#00D4AA']}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.categoryIconCircle}
                    >
                      <Ionicons name={cat.icon.replace('-outline', '') as any} size={24} color="#FFFFFF" />
                    </LinearGradient>
                  ) : (
                    <View style={[
                      styles.categoryIconCircle, 
                      { 
                        backgroundColor: theme.pillBg,
                        borderColor: theme.cardBorder,
                      }
                    ]}>
                      <Ionicons name={cat.icon as any} size={24} color={theme.textSecondary} />
                    </View>
                  )}
                  <Text style={[
                    styles.categoryLabel, 
                    { color: isActive ? theme.text : theme.textSecondary, fontWeight: isActive ? '700' : '600' }
                  ]}>
                    {cat.id === 'mini' ? t('miniTruck') :
                     cat.id === 'open' ? t('openBody') :
                     cat.id === 'container' ? t('container') : t('trailer')}
                  </Text>
                </AnimatedButton>
              );
            })}
          </ScrollView>

          {/* Route Planning Box */}
          <View style={[
            styles.routeBoxCard, 
            { 
              backgroundColor: theme.isDark ? 'rgba(255, 255, 255, 0.05)' : '#FFFFFF',
              borderColor: theme.cardBorder,
            }
          ]}>
            {/* From Input */}
            <View style={styles.routeRow}>
              <View style={styles.routeDotGreen} />
              <View style={styles.routeTextContainer}>
                <Text style={[styles.routeLabelSmall, { color: theme.textSecondary }]}>{t('fromLabel')}</Text>
                <TextInput
                  style={[styles.routeInputMain, { color: theme.text }]}
                  value={fromLocation}
                  onChangeText={setFromLocation}
                  placeholderTextColor={theme.textSecondary}
                />
                <TextInput
                  style={[styles.routeInputSub, { color: theme.textSecondary }]}
                  value={fromSub}
                  onChangeText={setFromSub}
                  placeholderTextColor={theme.textSecondary}
                />
              </View>
            </View>

            {/* Swap Button Line */}
            <View style={styles.separatorContainer}>
              <View style={[styles.separatorLine, { backgroundColor: theme.cardBorder }]} />
              <AnimatedButton style={[styles.swapBtn, { backgroundColor: theme.isDark ? '#0D112B' : '#FFFFFF', borderColor: theme.cardBorder }]} onPress={handleSwap}>
                <Ionicons name="swap-vertical" size={16} color="#00D4AA" />
              </AnimatedButton>
            </View>

            {/* To Input */}
            <View style={styles.routeRow}>
              <View style={styles.routeDotRed} />
              <View style={styles.routeTextContainer}>
                <Text style={[styles.routeLabelSmall, { color: theme.textSecondary }]}>{t('toLabel')}</Text>
                <TextInput
                  style={[styles.routeInputMain, { color: theme.text }]}
                  value={toLocation}
                  onChangeText={setToLocation}
                  placeholderTextColor={theme.textSecondary}
                />
                <TextInput
                  style={[styles.routeInputSub, { color: theme.textSecondary }]}
                  value={toSub}
                  onChangeText={setToSub}
                  placeholderTextColor={theme.textSecondary}
                />
              </View>
            </View>

            <View style={[styles.divider, { backgroundColor: theme.cardBorder }]} />

            {/* Date & Weight Row */}
            <View style={styles.dateTimeRow}>
              <AnimatedButton style={styles.dateSelector} onPress={() => {}}>
                <Ionicons name="calendar-outline" size={18} color="#00D4AA" />
                <View>
                  <Text style={[styles.routeLabelSmall, { color: theme.textSecondary }]}>{t('departingOn')}</Text>
                  <Text style={[styles.dateValueText, { color: theme.text }]}>{departingDate}</Text>
                </View>
              </AnimatedButton>

              <View style={[styles.verticalDivider, { backgroundColor: theme.cardBorder }]} />

              <AnimatedButton style={styles.weightSelector} onPress={() => {}}>
                <Ionicons name="cube-outline" size={18} color="#00D4AA" />
                <View>
                  <Text style={[styles.routeLabelSmall, { color: theme.textSecondary }]}>{t('loadCapacity')}</Text>
                  <Text style={[styles.weightValueText, { color: theme.text }]}>{weight}</Text>
                </View>
              </AnimatedButton>
            </View>

            {/* Search Button */}
            <AnimatedButton 
              onPress={() => router.push('/shipper/book')}
              style={{ width: '100%', borderRadius: 16, overflow: 'hidden' }}
            >
              <LinearGradient
                colors={['#1E3EF0', '#00D4AA']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.searchBtn}
              >
                <Text style={styles.searchBtnText}>{t('searchTrucks')}</Text>
              </LinearGradient>
            </AnimatedButton>
          </View>

          {/* Banner Promo Card */}
          <View style={[
            styles.bannerCard, 
            { 
              backgroundColor: theme.cardBg,
              borderColor: theme.cardBorder,
            }
          ]}>
            <View style={styles.bannerTextCol}>
              <Text style={styles.bannerTitle}>{t('readyForShipment')}</Text>
              <Text style={[styles.bannerSub, { color: theme.textSecondary }]}>{t('transporterPromo')}</Text>
            </View>
            <LinearGradient
              colors={['#1E3EF0', '#00D4AA']}
              style={styles.bannerImageContainer}
            >
              <Ionicons name="rocket-outline" size={28} color="#FFFFFF" />
            </LinearGradient>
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
    bottom: '40%',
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
    alignItems: 'center',
    justifyContent: 'center',
  },
  balanceContainer: {
    justifyContent: 'center',
  },
  balanceValue: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  balanceLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  headerBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notificationBadge: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF6B6B',
    position: 'absolute',
    top: 12,
    right: 12,
  },

  greetingSection: {
    marginVertical: 16,
  },
  greetingText: {
    fontSize: 16,
    fontWeight: '600',
  },
  greetingTitle: {
    fontSize: 28,
    fontWeight: '800',
    marginTop: 2,
  },

  searchBarWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 52,
    marginBottom: 20,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
  },
  mapBadge: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: 'rgba(0, 212, 170, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  categoriesRow: {
    gap: 12,
    marginBottom: 20,
    paddingBottom: 4,
  },
  categoryCard: {
    alignItems: 'center',
    gap: 8,
    width: 76,
  },
  categoryIconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryLabel: {
    fontSize: 12,
  },

  routeBoxCard: {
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
  routeRow: {
    flexDirection: 'row',
    gap: 14,
    alignItems: 'flex-start',
  },
  routeDotGreen: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#00D4AA',
    marginTop: 18,
    ...Platform.select({
      ios: {
        shadowColor: '#00D4AA',
        shadowOpacity: 0.5,
        shadowRadius: 5,
      },
      android: {},
      web: {
        boxShadow: '0px 0px 5px rgba(0, 212, 170, 0.5)',
      },
    }),
  },
  routeDotRed: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#FF6B6B',
    marginTop: 18,
    ...Platform.select({
      ios: {
        shadowColor: '#FF6B6B',
        shadowOpacity: 0.5,
        shadowRadius: 5,
      },
      android: {},
      web: {
        boxShadow: '0px 0px 5px rgba(255, 107, 107, 0.5)',
      },
    }),
  },
  routeTextContainer: {
    flex: 1,
  },
  routeLabelSmall: {
    fontSize: 12,
    fontWeight: '600',
  },
  routeInputMain: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 2,
    padding: 0,
  },
  routeInputSub: {
    fontSize: 13,
    marginTop: 1,
    padding: 0,
  },
  separatorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
    position: 'relative',
    height: 24,
  },
  separatorLine: {
    flex: 1,
    height: 1,
    marginLeft: 24,
  },
  swapBtn: {
    position: 'absolute',
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  divider: {
    height: 1,
    marginVertical: 18,
  },
  dateTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  dateSelector: {
    flex: 1,
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  weightSelector: {
    flex: 1,
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    paddingLeft: 16,
  },
  verticalDivider: {
    width: 1,
    height: 30,
  },
  dateValueText: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 2,
  },
  weightValueText: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 2,
  },
  searchBtn: {
    borderRadius: 16,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  bannerCard: {
    borderWidth: 1,
    borderRadius: 24,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bannerTextCol: {
    flex: 1,
    gap: 6,
  },
  bannerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#00D4AA',
    lineHeight: 24,
  },
  bannerSub: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 16,
  },
  bannerImageContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
