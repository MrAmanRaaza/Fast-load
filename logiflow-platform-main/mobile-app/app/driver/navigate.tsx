import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert, Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Fonts, Spacing, BorderRadius } from '../../constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useAppTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import AnimatedButton from '../../components/AnimatedButton';
import { useToast } from '../../context/ToastContext';

const { width } = Dimensions.get('window');

export default function DriverNavigate() {
  const { theme } = useAppTheme();
  const { t } = useLanguage();
  const { showToast } = useToast();
  const [arrived, setArrived] = useState(false);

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
          <TouchableOpacity 
            onPress={() => router.back()} 
            style={[
              styles.backBtn, 
              { 
                backgroundColor: theme.headerBtnBg,
                borderColor: theme.headerBtnBorder,
              }
            ]} 
            activeOpacity={0.7}
          >
            <Ionicons name="arrow-back" size={24} color={theme.text} />
          </TouchableOpacity>
          <Text style={[styles.pageTitle, { color: theme.text }]}>{t('navigation')}</Text>
          <View style={{ width: 24 }} />
        </View>

        {/* Schematic Dark/Light Map View */}
        <View style={[styles.mapContainer, { backgroundColor: theme.isDark ? '#0A0E2A' : '#E8EBFD', borderColor: theme.cardBorder }]}>
          <View style={styles.mockMapBackground}>
            {/* Grid Lines / Streets */}
            <View style={[styles.street, { backgroundColor: theme.isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)', top: '30%', left: 0, right: 0, height: 16 }]} />
            <View style={[styles.street, { backgroundColor: theme.isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)', top: 0, bottom: 0, left: '35%', width: 16 }]} />
            <View style={[styles.street, { backgroundColor: theme.isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)', top: '65%', left: 0, right: 0, height: 16 }]} />
            
            {/* Roundabout */}
            <View style={[styles.roundaboutOuter, { backgroundColor: theme.isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)' }]}>
              <View style={[styles.roundaboutInner, { backgroundColor: theme.isDark ? '#0A0E2A' : '#E8EBFD' }]} />
            </View>

            {/* Buildings Blocks */}
            <View style={[styles.building, { borderColor: theme.cardBorder, backgroundColor: theme.isDark ? 'rgba(255,255,255,0.01)' : 'rgba(0,0,0,0.01)', top: 15, left: 15, width: '25%', height: 50 }]} />
            <View style={[styles.building, { borderColor: theme.cardBorder, backgroundColor: theme.isDark ? 'rgba(255,255,255,0.01)' : 'rgba(0,0,0,0.01)', top: 15, right: 15, width: '50%', height: 60 }]} />
            <View style={[styles.building, { borderColor: theme.cardBorder, backgroundColor: theme.isDark ? 'rgba(255,255,255,0.01)' : 'rgba(0,0,0,0.01)', top: '40%', left: 15, width: '25%', height: 80 }]} />
            <View style={[styles.building, { borderColor: theme.cardBorder, backgroundColor: theme.isDark ? 'rgba(255,255,255,0.01)' : 'rgba(0,0,0,0.01)', top: '40%', right: 15, width: '50%', height: 70 }]} />

            {/* Route line */}
            <View style={styles.routePathLine} />

            {/* Vehicle Pin */}
            <View style={[styles.locationPin, { bottom: '25%', left: '33%' }]}>
              <View style={styles.pinDot} />
              <View style={styles.pinRing} />
            </View>

            {/* Destination Pin */}
            <View style={[styles.locationPin, { top: '22%', left: '33%' }]}>
              <Ionicons name="pin" size={24} color="#FF6B6B" />
            </View>
          </View>

          {/* Location info box */}
          <View style={[
            styles.mapOverlayBox, 
            { 
              backgroundColor: theme.isDark ? 'rgba(13, 17, 43, 0.95)' : '#FFFFFF',
              borderColor: theme.cardBorder,
            }
          ]}>
            <Text style={[styles.overlayTitle, { color: theme.text }]}>Pune → Ahmedabad</Text>
            <Text style={[styles.overlaySub, { color: theme.textSecondary }]}>NH 48 · {arrived ? '0' : '660'} {t('kmRemaining')}</Text>
          </View>
        </View>

        {/* Trip Info Bar */}
        <View style={[
          styles.tripBar, 
          { 
            backgroundColor: theme.cardBg,
            borderColor: theme.cardBorder,
          }
        ]}>
          <View style={styles.tripBarItem}>
            <Text style={[styles.tripBarValue, { color: theme.text }]}>{arrived ? '0m' : '6h 20m'}</Text>
            <Text style={[styles.tripBarLabel, { color: theme.textSecondary }]}>{t('eta')}</Text>
          </View>
          <View style={[styles.tripBarDivider, { backgroundColor: theme.cardBorder }]} />
          <View style={styles.tripBarItem}>
            <Text style={[styles.tripBarValue, { color: theme.text }]}>{arrived ? '0 km' : '449 km'}</Text>
            <Text style={[styles.tripBarLabel, { color: theme.textSecondary }]}>{t('remaining')}</Text>
          </View>
          <View style={[styles.tripBarDivider, { backgroundColor: theme.cardBorder }]} />
          <View style={styles.tripBarItem}>
            <Text style={[styles.tripBarValue, { color: theme.text }]}>{arrived ? '0 km/h' : '68 km/h'}</Text>
            <Text style={[styles.tripBarLabel, { color: theme.textSecondary }]}>{t('speed')}</Text>
          </View>
        </View>

        {/* Alerts Horizontal Scroll */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.alertsRow}
        >
          {[
            { icon: 'car-outline', label: t('fuelStation'), dist: '12 km' },
            { icon: 'restaurant', label: t('dhaba'), dist: '18 km' },
            { icon: 'card', label: t('tollBooth'), dist: '34 km' },
            { icon: 'warning', label: t('speedZone'), dist: '5 km' },
          ].map((a) => (
            <TouchableOpacity
              key={a.label}
              style={[
                styles.alertPill, 
                { 
                  backgroundColor: theme.cardBg,
                  borderColor: theme.cardBorder,
                }
              ]}
              onPress={() => Alert.alert(a.label, `${t('nearestAlert')} ${a.dist}`)}
              activeOpacity={0.8}
            >
              <View style={[styles.alertIconCircle, { backgroundColor: theme.isDark ? 'rgba(0, 212, 170, 0.15)' : '#E8FDF9' }]}>
                <Ionicons name={a.icon as any} size={18} color="#00D4AA" />
              </View>
              <Text style={[styles.alertLabel, { color: theme.text }]}>{a.label}</Text>
              <Text style={[styles.alertDist, { color: theme.textSecondary }]}>{a.dist}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Bottom Actions */}
        <View style={styles.bottomActions}>
          <AnimatedButton
            style={[
              styles.podBtn, 
              { 
                backgroundColor: theme.cardBg,
                borderColor: theme.cardBorder,
              }
            ]}
            onPress={() => {
              Alert.alert(t('podUploadTitle'), t('podUploadMessage'), [
                { text: t('cancel'), style: 'cancel' },
                { text: t('captureUpload'), onPress: () => showToast(t('podSuccess'), 'success') }
              ]);
            }}
          >
            <Text style={[styles.podBtnText, { color: theme.text }]}>📷 {t('uploadPod')}</Text>
          </AnimatedButton>
          
          <AnimatedButton
            style={[styles.arrivedBtn, arrived ? styles.arrivedBtnDone : styles.arrivedBtnActive]}
            onPress={() => {
              const nextState = !arrived;
              setArrived(nextState);
              showToast(nextState ? t('arrivedTitle') : t('departedTitle'), 'success');
            }}
          >
            <Text style={styles.arrivedBtnText}>
              {arrived ? `✅ ${t('arrivedLabel')}` : `📍 ${t('markArrived')}`}
            </Text>
          </AnimatedButton>
        </View>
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

  mapContainer: {
    height: 240, 
    marginHorizontal: 20,
    borderRadius: 24, 
    overflow: 'hidden',
    position: 'relative',
    borderWidth: 1, 
  },
  mockMapBackground: {
    ...StyleSheet.absoluteFillObject,
  },
  street: {
    position: 'absolute',
  },
  roundaboutOuter: {
    position: 'absolute',
    top: '35%',
    left: '25%',
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  roundaboutInner: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  building: {
    position: 'absolute',
    borderWidth: 1,
    borderRadius: 6,
  },
  routePathLine: {
    position: 'absolute',
    top: '25%',
    left: '36%',
    height: '50%',
    width: 6,
    backgroundColor: '#00D4AA',
    opacity: 0.3,
  },
  locationPin: {
    position: 'absolute',
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#00D4AA' },
  pinRing: {
    position: 'absolute', width: 20, height: 20,
    borderRadius: 10, borderWidth: 2, borderColor: 'rgba(0, 212, 170, 0.4)',
  },

  mapOverlayBox: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
  },
  overlayTitle: { fontWeight: 'bold', fontSize: 13 },
  overlaySub: { fontSize: 11, marginTop: 2, fontWeight: '600' },

  tripBar: {
    flexDirection: 'row', 
    marginHorizontal: 20, 
    marginTop: 16,
    borderRadius: 20,
    padding: 16, 
    borderWidth: 1, 
  },
  tripBarItem: { flex: 1, alignItems: 'center' },
  tripBarValue: { fontWeight: 'bold', fontSize: 16 },
  tripBarLabel: { fontSize: 12, marginTop: 2, fontWeight: '600' },
  tripBarDivider: { width: 1 },

  alertsRow: { 
    paddingHorizontal: 20, 
    paddingVertical: 16, 
    gap: 10,
  },
  alertPill: {
    borderRadius: 18,
    borderWidth: 1, 
    padding: 12, 
    alignItems: 'center', 
    minWidth: 90,
    gap: 4,
  },
  alertIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  alertLabel: { fontSize: 11, fontWeight: '700' },
  alertDist: { fontSize: 10, fontWeight: '600' },

  bottomActions: {
    flexDirection: 'row', 
    gap: 12, 
    paddingHorizontal: 20,
    paddingBottom: 110,
  },
  podBtn: {
    flex: 1, 
    borderRadius: 16,
    borderWidth: 1, 
    height: 50, 
    alignItems: 'center',
    justifyContent: 'center',
  },
  podBtnText: { fontWeight: 'bold', fontSize: 13 },
  arrivedBtn: { 
    flex: 1.5, 
    borderRadius: 16, 
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrivedBtnActive: {
    backgroundColor: '#1E3EF0',
  },
  arrivedBtnDone: {
    backgroundColor: '#2ECC71',
  },
  arrivedBtnText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 14 },
});
