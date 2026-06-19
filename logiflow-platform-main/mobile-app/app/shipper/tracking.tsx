import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Dimensions, TextInput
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

const { width, height } = Dimensions.get('window');

export default function ShipperTracking() {
  const { theme } = useAppTheme();
  const { t } = useLanguage();
  const [activeMode, setActiveMode] = useState('full'); // 'full' or 'part'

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

      <SafeAreaView style={styles.safe}>
        <FadeInView style={{ flex: 1 }}>
          {/* Map Header Overlay */}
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
            <Text style={[styles.pageTitle, { color: theme.text }]}>{t('mapTracker')}</Text>
            <View style={{ width: 24 }} />
          </View>

          {/* Futuristic Schematic Dark/Light Map */}
          <View style={[styles.mapContainer, { backgroundColor: theme.isDark ? '#0A0E2A' : '#E8EBFD' }]}>
            <View style={styles.mockMapBackground}>
              {/* Grid Lines / Streets */}
              <View style={[styles.street, { backgroundColor: theme.isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)', top: '30%', left: 0, right: 0, height: 20 }]} />
              <View style={[styles.street, { backgroundColor: theme.isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)', top: 0, bottom: 0, left: '40%', width: 20 }]} />
              <View style={[styles.street, { backgroundColor: theme.isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)', top: '70%', left: 0, right: 0, height: 20 }]} />
              
              {/* Roundabout */}
              <View style={[styles.roundaboutOuter, { backgroundColor: theme.isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)' }]}>
                <View style={[styles.roundaboutInner, { backgroundColor: theme.isDark ? '#0A0E2A' : '#E8EBFD' }]} />
              </View>

              {/* Buildings Blocks */}
              <View style={[styles.building, { borderColor: theme.cardBorder, backgroundColor: theme.isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)', top: 20, left: 20, width: '30%', height: 60 }]} />
              <View style={[styles.building, { borderColor: theme.cardBorder, backgroundColor: theme.isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)', top: 20, right: 20, width: '45%', height: 80 }]} />
              <View style={[styles.building, { borderColor: theme.cardBorder, backgroundColor: theme.isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)', top: '38%', left: 20, width: '30%', height: 100 }]} />
              <View style={[styles.building, { borderColor: theme.cardBorder, backgroundColor: theme.isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)', top: '38%', right: 20, width: '45%', height: 90 }]} />
              <View style={[styles.building, { borderColor: theme.cardBorder, backgroundColor: theme.isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)', bottom: 20, left: 20, width: '30%', height: 60 }]} />
              <View style={[styles.building, { borderColor: theme.cardBorder, backgroundColor: theme.isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)', bottom: 20, right: 20, width: '45%', height: 60 }]} />

              {/* Glowing neon route path */}
              <View style={styles.routePathLine} />

              {/* Glowing Target Marker */}
              <View style={[styles.mapMarker, { top: '55%', left: '38%' }]}>
                <View style={styles.markerCircleOuter}>
                  <View style={styles.markerCircleInner} />
                </View>
              </View>
            </View>

            {/* Recenter Button */}
            <AnimatedButton 
              style={[styles.recenterBtn, { backgroundColor: theme.isDark ? '#0D112B' : '#FFFFFF', borderColor: theme.cardBorder }]} 
              onPress={() => {}}
            >
              <Ionicons name="locate" size={22} color="#00D4AA" />
            </AnimatedButton>
          </View>

        {/* Bottom Details Sheet */}
        <View style={[
          styles.bottomSheet, 
          { 
            backgroundColor: theme.isDark ? '#0D112B' : '#FFFFFF',
            borderColor: theme.cardBorder,
          }
        ]}>
          <Text style={[styles.sheetTitle, { color: theme.text }]}>{t('whatDoYouWant')}</Text>

          {/* Search Anything Bar */}
          <View style={[
            styles.searchBarWrapper, 
            { 
              backgroundColor: theme.pillBg,
              borderColor: theme.cardBorder,
            }
          ]}>
            <Ionicons name="search-outline" size={20} color={theme.textSecondary} style={styles.searchIcon} />
            <TextInput
              style={[styles.searchInput, { color: theme.text }]}
              placeholder={t('searchAnything')}
              placeholderTextColor={theme.textSecondary}
            />
          </View>

          {/* Booking Modes */}
          <View style={styles.modeBtnRow}>
            <AnimatedButton 
              style={[
                styles.modeBtn, 
                activeMode === 'full' ? styles.modeBtnActive : [styles.modeBtnInactive, { backgroundColor: theme.pillBg, borderColor: theme.cardBorder }]
              ]}
              onPress={() => setActiveMode('full')}
            >
              <Ionicons 
                name="cube-outline" 
                size={20} 
                color={activeMode === 'full' ? '#00D4AA' : theme.textSecondary} 
              />
              <Text style={[
                styles.modeBtnText, 
                activeMode === 'full' ? styles.modeBtnTextActive : { color: theme.textSecondary }
              ]}>
                {t('fullLoad')}
              </Text>
            </AnimatedButton>

            <AnimatedButton 
              style={[
                styles.modeBtn, 
                activeMode === 'part' ? styles.modeBtnActive : [styles.modeBtnInactive, { backgroundColor: theme.pillBg, borderColor: theme.cardBorder }]
              ]}
              onPress={() => setActiveMode('part')}
            >
              <Ionicons 
                name="people-outline" 
                size={20} 
                color={activeMode === 'part' ? '#00D4AA' : theme.textSecondary} 
              />
              <Text style={[
                styles.modeBtnText, 
                activeMode === 'part' ? styles.modeBtnTextActive : { color: theme.textSecondary }
              ]}>
                {t('partLoad')}
              </Text>
            </AnimatedButton>
          </View>
        </View>
        </FadeInView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  safe: { flex: 1 },
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    zIndex: 10,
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

  mapContainer: {
    flex: 1,
    position: 'relative',
  },
  mockMapBackground: {
    ...StyleSheet.absoluteFillObject,
  },
  street: {
    position: 'absolute',
  },
  roundaboutOuter: {
    position: 'absolute',
    top: '40%',
    left: '30%',
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  roundaboutInner: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  building: {
    position: 'absolute',
    borderWidth: 1,
    borderRadius: 8,
  },
  routePathLine: {
    position: 'absolute',
    top: '30%',
    left: '42%',
    height: '42%',
    width: 6,
    backgroundColor: '#00D4AA',
    opacity: 0.3,
  },
  mapMarker: {
    position: 'absolute',
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  markerCircleOuter: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 212, 170, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  markerCircleInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#00D4AA',
  },
  recenterBtn: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  bottomSheet: {
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 110, 
    borderTopWidth: 1,
  },
  sheetTitle: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 16,
  },
  searchBarWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 52,
    marginBottom: 18,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
  },
  modeBtnRow: {
    flexDirection: 'row',
    gap: 12,
  },
  modeBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 50,
    borderRadius: 14,
    borderWidth: 1,
  },
  modeBtnActive: {
    backgroundColor: 'rgba(0, 212, 170, 0.1)',
    borderColor: '#00D4AA',
  },
  modeBtnInactive: {
  },
  modeBtnText: {
    fontSize: 14,
    fontWeight: '700',
  },
  modeBtnTextActive: {
    color: '#00D4AA',
  },
});
