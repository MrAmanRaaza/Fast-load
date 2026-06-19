import React, { useEffect, useRef } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, ScrollView,
  Dimensions, Image, Animated, Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import LanguagePicker from '../components/LanguagePicker';
import AnimatedButton from '../components/AnimatedButton';
import FadeInView from '../components/FadeInView';

const { width } = Dimensions.get('window');

function AutoScrollingPills({ features, theme }: { features: string[], theme: any }) {
  const scrollRef = useRef<ScrollView>(null);
  const offset = useRef(0);
  const maxScroll = useRef(300);

  useEffect(() => {
    let animationId: number;
    const scroll = () => {
      offset.current += 0.45; // slow, smooth speed
      if (offset.current >= maxScroll.current) {
        offset.current = 0;
      }
      scrollRef.current?.scrollTo({ x: offset.current, animated: false });
      animationId = requestAnimationFrame(scroll);
    };

    const timer = setTimeout(() => {
      animationId = requestAnimationFrame(scroll);
    }, 800);

    return () => {
      clearTimeout(timer);
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, []);

  // Duplicate features list to allow seamless loop
  const doubleFeatures = [...features, ...features, ...features];

  return (
    <ScrollView
      ref={scrollRef}
      horizontal
      showsHorizontalScrollIndicator={false}
      scrollEnabled={false}
      contentContainerStyle={styles.pillsRow}
      onContentSizeChange={(w, h) => {
        maxScroll.current = w / 3;
      }}
    >
      {doubleFeatures.map((feat, idx) => (
        <View key={feat + '-' + idx} style={[
          styles.pill,
          {
            backgroundColor: theme.pillBg,
            borderColor: theme.cardBorder,
          }
        ]}>
          <Text style={[styles.pillText, { color: theme.text }]}>{feat}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

function AnimatedIconWrapper({ children }: { children: React.ReactNode }) {
  const floatAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -4, // floats up by 4px
          duration: 1800,
          useNativeDriver: Platform.OS !== 'web',
        }),
        Animated.timing(floatAnim, {
          toValue: 0, // floats back down
          duration: 1800,
          useNativeDriver: Platform.OS !== 'web',
        })
      ])
    ).start();
  }, []);

  return (
    <Animated.View style={{ transform: [{ translateY: floatAnim }] }}>
      {children}
    </Animated.View>
  );
}

type AppCard = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: keyof typeof Ionicons.glyphMap;
  route: string;
  features: string[];
  glowColor: string;
  localImage?: any;
};

export default function PortalSelectScreen() {
  const { theme, toggleTheme } = useAppTheme();
  const { logout } = useAuth();
  const { t } = useLanguage();

  const cards: AppCard[] = [
    {
      id: 'driver',
      title: t('driverPortal'),
      subtitle: t('driver'),
      description: t('driverDesc'),
      iconName: 'bus',
      route: '/driver',
      features: [t('navigation'), t('uploadPod'), t('walletBalance'), t('myTrips')],
      glowColor: '#00D4AA',
      localImage: require('../assets/images/truck_owner_logo_processed.png'),
    },
    {
      id: 'shipper',
      title: t('shipperPortal'),
      subtitle: t('shipper'),
      description: t('shipperDesc'),
      iconName: 'business',
      route: '/shipper',
      features: [t('bookLoad'), t('trackLoad'), t('invoices'), t('liveTracking')],
      glowColor: '#1E3EF0',
      localImage: require('../assets/images/shipper_logo_processed.png'),
    },
  ];

  return (
    <View style={{ flex: 1 }}>
      <View style={[styles.root, { backgroundColor: theme.isDark ? '#080A1A' : '#F5F6FA' }]}>
        {/* Background Gradients */}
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
            <ScrollView
              contentContainerStyle={styles.scroll}
              showsVerticalScrollIndicator={false}
            >
            {/* Header */}
            <View style={styles.header}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, flex: 1 }}>
                <View style={[
                  styles.logoBadge,
                  {
                    backgroundColor: '#FFFFFF',
                    borderColor: theme.isDark ? 'rgba(255, 255, 255, 0.15)' : '#D6DCFF',
                    borderWidth: 1.5,
                    overflow: 'hidden',
                    width: 52,
                    height: 52,
                    borderRadius: 16,
                    ...Platform.select({
                      ios: {
                        shadowColor: theme.isDark ? '#00D4AA' : '#1E3EF0',
                        shadowOpacity: theme.isDark ? 0.25 : 0.08,
                      },
                      android: {},
                      web: {
                        boxShadow: theme.isDark ? '0px 4px 8px rgba(0, 212, 170, 0.25)' : '0px 4px 8px rgba(30, 62, 240, 0.08)',
                      }
                    }),
                    justifyContent: 'center',
                    alignItems: 'center',
                  }
                ]}>
                  <Image
                    source={require('../assets/images/truck_logo_new.png')}
                    resizeMode="cover"
                    style={{ width: '100%', height: '100%' }}
                  />
                </View>
                <View>
                  <Text style={[styles.brandName, { color: theme.text }]}>
                    <Text style={{ color: theme.isDark ? '#00D4AA' : '#1E3EF0', fontWeight: '900' }}>Fast</Text>
                    <Text style={{ fontWeight: '500' }}>Load</Text>
                  </Text>
                  <Text style={[styles.brandTagline, { color: theme.textSecondary }]}>{t('nextGenLogistics')}</Text>
                </View>
              </View>

              <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
                <LanguagePicker />
                {/* Logout Button */}
                <AnimatedButton
                  style={[
                    styles.themeToggleBtn,
                    {
                      backgroundColor: theme.headerBtnBg,
                      borderColor: theme.headerBtnBorder,
                    }
                  ]}
                  onPress={() => {
                    logout();
                    router.replace('/');
                  }}
                >
                  <Ionicons
                    name="log-out-outline"
                    size={20}
                    color="#E74C3C"
                  />
                </AnimatedButton>

                {/* Light/Dark Toggle Switch */}
                <AnimatedButton
                  style={[
                    styles.themeToggleBtn,
                    {
                      backgroundColor: theme.headerBtnBg,
                      borderColor: theme.headerBtnBorder,
                    }
                  ]}
                  onPress={toggleTheme}
                >
                  <Ionicons
                    name={theme.isDark ? 'sunny' : 'moon'}
                    size={20}
                    color={theme.isDark ? '#00D4AA' : '#1E3EF0'}
                  />
                </AnimatedButton>
              </View>
            </View>

            {/* Hero */}
            <View style={styles.hero}>
              <Text style={[styles.heroTitle, { color: theme.text }]}>
                {t('digitalFreightExchange')}
              </Text>
              <Text style={[styles.heroSub, { color: theme.textSecondary }]}>
                {t('selectPortal')}
              </Text>
            </View>

            {/* Stats Translucent Box */}
            <View style={[
              styles.statsRow,
              {
                backgroundColor: theme.cardBg,
                borderColor: theme.cardBorder,
              }
            ]}>
              {[
                { n: '4,850+', l: t('activeDrivers'), color: '#00D4AA' },
                { n: '98K+', l: t('loadsCompleted'), color: theme.text },
                { n: '₹12.4Cr', l: t('monthlyVolume'), color: '#1E3EF0' },
              ].map((s) => (
                <View key={s.l} style={styles.statItem}>
                  <Text style={[styles.statNum, { color: s.color }]}>{s.n}</Text>
                  <Text style={[styles.statLabel, { color: theme.textSecondary }]}>{s.l}</Text>
                </View>
              ))}
            </View>

            {/* App Selection Cards */}
            <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>{t('selectPortal')}</Text>

            {cards.map((card) => (
              <AnimatedButton
                key={card.id}
                style={styles.cardWrapper}
                onPress={() => router.push(card.route as never)}
              >
                <LinearGradient
                  colors={
                    theme.isDark
                      ? ['rgba(255, 255, 255, 0.05)', 'rgba(255, 255, 255, 0.02)']
                      : ['#FFFFFF', '#FFFFFF']
                  }
                  style={[
                    styles.card,
                    {
                      borderColor: theme.cardBorder,
                      ...Platform.select({
                        ios: {
                          shadowColor: '#000000',
                          shadowOpacity: theme.isDark ? 0.2 : 0.04,
                        },
                        android: {},
                        web: {
                          boxShadow: theme.isDark ? '0px 10px 28px rgba(0, 0, 0, 0.2)' : '0px 10px 28px rgba(0, 0, 0, 0.04)',
                        }
                      })
                    }
                  ]}
                >
                  {/* Top Glowing Header */}
                  <View style={styles.cardHeader}>
                    <AnimatedIconWrapper>
                      {card.localImage ? (
                        <View style={[
                          styles.iconContainer,
                          {
                            backgroundColor: theme.isDark ? 'rgba(255, 255, 255, 0.05)' : '#F0F3FF',
                            borderColor: theme.isDark ? 'rgba(0, 212, 170, 0.25)' : '#D6DCFF',
                            borderWidth: 1.5,
                            overflow: 'hidden',
                            width: 76,
                            height: 76,
                            borderRadius: 22,
                            justifyContent: 'center',
                            alignItems: 'center',
                          }
                        ]}>
                          <Image
                            source={card.localImage}
                            resizeMode="contain"
                            tintColor={theme.isDark ? '#00D4AA' : '#1E3EF0'}
                            style={{
                              width: '85%',
                              height: '85%',
                            }}
                          />
                        </View>
                      ) : (
                        <LinearGradient
                          colors={['#1E3EF0', card.glowColor]}
                          start={{ x: 0, y: 0 }}
                          end={{ x: 1, y: 1 }}
                          style={styles.iconContainer}
                        >
                          <Ionicons name={card.iconName} size={24} color="#FFFFFF" />
                        </LinearGradient>
                      )}
                    </AnimatedIconWrapper>

                    <View style={styles.cardHeaderText}>
                      <Text style={[styles.cardTitle, { color: theme.text }]}>{card.title}</Text>
                      <Text style={[styles.cardSubtitle, { color: theme.textSecondary }]}>{card.subtitle}</Text>
                    </View>

                    <View style={[
                      styles.arrowBadge,
                      {
                        backgroundColor: theme.pillBg,
                        borderColor: theme.cardBorder,
                      }
                    ]}>
                      <Ionicons name="chevron-forward" size={18} color={theme.isDark ? '#00D4AA' : '#1E3EF0'} />
                    </View>
                  </View>

                  <Text style={[styles.cardDesc, { color: theme.textSecondary }]}>{card.description}</Text>

                  {/* Feature Pills */}
                  <AutoScrollingPills features={card.features} theme={theme} />
                </LinearGradient>
              </AnimatedButton>
            ))}

            {/* Footer note */}
            <Text style={[styles.footerNote, { color: theme.textSecondary }]}>
              🇮🇳 Built for futuristic Indian Freight Management
            </Text>
            </ScrollView>
          </FadeInView>
        </SafeAreaView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, position: 'relative' },
  safe: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingBottom: 40 },

  // Background glow aesthetics
  glowCircle1: {
    position: 'absolute',
    top: -50,
    right: -50,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#1E3EF0',
    opacity: 0.15,
  },
  glowCircle2: {
    position: 'absolute',
    bottom: '20%',
    left: -80,
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: '#00D4AA',
    opacity: 0.1,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 20,
    paddingBottom: 16,
  },
  logoBadge: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#1E3EF0',
        shadowOpacity: 0.3,
        shadowOffset: { width: 0, height: 4 },
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
      web: {
        boxShadow: '0px 4px 8px rgba(30, 62, 240, 0.3)',
      },
    }),
  },
  brandName: {
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  brandTagline: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 1,
  },
  themeToggleBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000000',
        shadowOpacity: 0.02,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 6,
      },
      android: {
        elevation: 2,
      },
      web: {
        boxShadow: '0px 2px 6px rgba(0, 0, 0, 0.02)',
      },
    }),
  },

  hero: { paddingVertical: 20 },
  heroTitle: {
    fontSize: 36,
    fontWeight: '800',
    lineHeight: 44,
  },
  heroAccent: {
    fontSize: 36,
    fontWeight: '800',
    color: '#00D4AA',
  },
  heroSub: {
    fontSize: 14,
    marginTop: 8,
    fontWeight: '600',
  },

  statsRow: {
    flexDirection: 'row',
    borderRadius: 24,
    padding: 18,
    marginBottom: 24,
    borderWidth: 1,
  },
  statItem: { flex: 1, alignItems: 'center' },
  statNum: {
    fontSize: 17,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 11,
    marginTop: 4,
    fontWeight: '600',
  },

  sectionTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: 16,
  },

  cardWrapper: {
    marginBottom: 20,
    borderRadius: 28,
  },
  card: {
    borderRadius: 28,
    padding: 20,
    borderWidth: 1,
    ...Platform.select({
      ios: {
        shadowOffset: { width: 0, height: 10 },
        shadowRadius: 28,
        shadowOpacity: 0.06,
      },
      android: {
        elevation: 6,
      },
      web: {
        boxShadow: '0px 10px 28px rgba(0, 0, 0, 0.06)',
      },
    }),
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 14,
  },
  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardHeaderText: { flex: 1 },
  cardTitle: {
    fontSize: 19,
    fontWeight: 'bold',
  },
  cardSubtitle: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  arrowBadge: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardDesc: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 16,
    fontWeight: '500',
  },
  pillsRow: { flexDirection: 'row', gap: 8, paddingRight: 20 },
  pill: {
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
  },
  pillText: {
    fontSize: 11,
    fontWeight: '700',
  },

  footerNote: {
    textAlign: 'center',
    fontSize: 12,
    marginTop: 24,
    fontWeight: '600',
  },
});
