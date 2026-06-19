import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert, Dimensions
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

const { width } = Dimensions.get('window');

const DRIVERS = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    rating: '99% On-time Delivery',
    initials: 'RK',
    rate: '₹18,500',
    vehicleName: 'Tata Prima 4930.S',
    vehicleSpecs: 'Container · 22T Capacity',
    eta: '15 mins away',
    bgGradient: ['rgba(30, 62, 240, 0.15)', 'rgba(0, 212, 170, 0.15)'],
    accentColor: '#00D4AA',
  },
  {
    id: '2',
    name: 'Gurpreet Singh',
    rating: '97% Safe Trips',
    initials: 'GS',
    rate: '₹22,000',
    vehicleName: 'BharatBenz 2823C',
    vehicleSpecs: 'Open Body · 18T Capacity',
    eta: '28 mins away',
    bgGradient: ['rgba(46, 204, 113, 0.15)', 'rgba(26, 188, 156, 0.15)'],
    accentColor: '#2ECC71',
  },
  {
    id: '3',
    name: 'Amit Sharma',
    rating: '94% Smooth Ride',
    initials: 'AS',
    rate: '₹14,200',
    vehicleName: 'Mahindra Blazo X',
    vehicleSpecs: 'Mini Truck · 8T Capacity',
    eta: '35 mins away',
    bgGradient: ['rgba(243, 156, 18, 0.15)', 'rgba(230, 126, 34, 0.15)'],
    accentColor: '#F39C12',
  }
];

export default function ChooseDriverScreen() {
  const { theme } = useAppTheme();
  const { locale, t } = useLanguage();
  const { showToast } = useToast();

  const getSuccessMessage = (driverName: string, rate: string, lang: string) => {
    const messages: Record<string, string> = {
      en: `Booking Confirmed! You have booked ${driverName} for ${rate}. The driver is on the way!`,
      hi: `बुकिंग की पुष्टि हो गई! आपने ${rate} में ${driverName} को बुक किया है। ड्राइवर रास्ते में है!`,
      hinglish: `Booking Confirmed! Aapne ${driverName} ko ${rate} me book kiya hai. Driver raste me hai!`,
      mr: `बुकिंग निश्चित झाली! आपण ${rate} मध्ये ${driverName} बुक केले आहे. ड्रायव्हर रस्त्यावर आहे!`,
      bn: `বুকিং নিশ্চিত হয়েছে! আপনি ${rate} এ ${driverName} বুক করেছেন। ড্রাইভার পথিমধ্যে রয়েছে!`,
      te: `బుకింగ్ ఖరారైంది! మీరు ${driverName} ని ${rate} కి బుక్ చేసారు. డ్రైవర్ వస్తున్నారు!`,
      ta: `புक्कीங் உறுதியானது! நீங்கள் ${driverName}-ஐ ${rate}-க்கு புக் செய்துள்ளீர்கள். டிரைவர் வந்துகொண்டிருக்கிறார்!`,
      gu: `બુકિંગ કન્ફર્મ થયું! તમે ${driverName} ને ${rate} માં બુક કર્યા છે. ડ્રાઇવર રસ્તામાં છે!`,
      kn: `ಬುಕಿಂಗ್ ಖಚಿತಪಟ್ಟಿದೆ! ನೀವು ${driverName} ಅವರನ್ನು ${rate} ಗೆ ಬುಕ್ ಮಾಡಿದ್ದೀರಿ. ಚಾಲಕರು ಬರುತ್ತಿದ್ದಾರೆ!`,
      or: `ବୁକିଂ ନିଶ୍ଚିତ ହେଲା! ଆପଣ ${rate} ରେ ${driverName} କୁ ବୁକ୍ କରିଛନ୍ତି। ଡ୍ରାଇଭର ବାଟରେ ଅଛନ୍ତି!`,
      pa: `ਬੁਕਿੰਗ ਦੀ ਪੁਸ਼ਟੀ ਹੋ ਗਈ! ਤੁਸੀਂ ${driverName} ਨੂੰ ${rate} ਵਿੱਚ ਬੁੱਕ ਕੀਤਾ ਹੈ। ਡਰਾਈਵਰ ਰਸਤੇ ਵਿੱਚ ਹੈ!`,
      ml: `ಬುക്കിംഗ് സ്ഥിരീകരിച്ചു! നിങ്ങൾ ${driverName}-നെ ${rate}-ന് ബുക്ക് ചെയ്തു. ഡ്രൈവർ വഴിയിലാണ്!`,
      as: `বुकিং নিশ্চিত হৈছে! আপুনি ${rate} ত ${driverName} ক বুক কৰিছে। চালকজন আহি আছে!`,
    };
    return messages[lang] || messages['en'];
  };

  const handleBook = (driverName: string, rate: string) => {
    showToast(getSuccessMessage(driverName, rate, locale), 'success');
    setTimeout(() => {
      router.push('/shipper/tracking');
    }, 1500);
  };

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
            <Text style={[styles.pageTitle, { color: theme.text }]}>{t('chooseDriver')}</Text>
            <View style={{ width: 24 }} />
          </View>

        {/* Driver Cards List */}
        <ScrollView 
          style={{ flex: 1 }} 
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          {DRIVERS.map((driver) => (
            <View key={driver.id} style={[
              styles.driverCard, 
              { 
                backgroundColor: theme.cardBg,
                borderColor: theme.cardBorder,
              }
            ]}>
              {/* Profile Row */}
              <View style={styles.profileRow}>
                <View style={[styles.avatarCircle, { backgroundColor: driver.accentColor + '20' }]}>
                  <Text style={[styles.avatarInitials, { color: driver.accentColor }]}>{driver.initials}</Text>
                </View>
                <View style={styles.profileInfo}>
                  <Text style={[styles.driverName, { color: theme.text }]}>{driver.name}</Text>
                  <Text style={[styles.driverRating, { color: theme.textSecondary }]}>
                    🎯 {driver.id === '1' ? `99% ${t('onTimeDelivery')}` :
                        driver.id === '2' ? `97% ${t('safeTrips')}` :
                        `94% ${t('smoothRide')}`}
                  </Text>
                </View>
                <View style={[
                  styles.rateBadge, 
                  { 
                    backgroundColor: theme.pillBg,
                    borderColor: theme.cardBorder,
                  }
                ]}>
                  <Text style={[styles.rateText, { color: theme.text }]}>{driver.rate}</Text>
                </View>
              </View>

              {/* Large Vehicle Illustration Container */}
              <LinearGradient 
                colors={driver.bgGradient as any}
                start={{ x: 0, y: 0 }} 
                end={{ x: 1, y: 1 }}
                style={styles.vehicleIllustContainer}
              >
                <Ionicons name="cube" size={68} color={driver.accentColor} />
                <View style={styles.truckBadge}>
                  <Text style={styles.truckBadgeText}>{t('verifiedPartner')}</Text>
                </View>
              </LinearGradient>

              {/* Info & CTA Row */}
              <View style={styles.bottomRow}>
                <View style={styles.vehicleInfoCol}>
                  <Text style={[styles.vehicleNameText, { color: theme.text }]}>{driver.vehicleName}</Text>
                  <View style={styles.etaRow}>
                    <Ionicons name="time-outline" size={14} color={theme.textSecondary} />
                    <Text style={[styles.etaText, { color: theme.textSecondary }]}>
                      {driver.id === '1' ? `15 ${t('minsAway')}` :
                       driver.id === '2' ? `28 ${t('minsAway')}` :
                       `35 ${t('minsAway')}`}
                    </Text>
                  </View>
                </View>
                
                <AnimatedButton 
                  onPress={() => handleBook(driver.name, driver.rate)}
                  style={{ borderRadius: 14, overflow: 'hidden' }}
                >
                  <LinearGradient
                    colors={['#1E3EF0', '#00D4AA']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.bookBtn}
                  >
                    <Text style={styles.bookBtnText}>{t('bookNow')}</Text>
                  </LinearGradient>
                </AnimatedButton>
              </View>
            </View>
          ))}
        </ScrollView>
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
    paddingHorizontal: 20,
    paddingBottom: 110,
    gap: 20,
  },

  driverCard: {
    borderRadius: 24,
    padding: 16,
    borderWidth: 1,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  avatarCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitials: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  profileInfo: {
    flex: 1,
  },
  driverName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  driverRating: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  rateBadge: {
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  rateText: {
    fontSize: 14,
    fontWeight: 'bold',
  },

  vehicleIllustContainer: {
    height: 140,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    position: 'relative',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  truckBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: 'rgba(13, 17, 43, 0.8)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  truckBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  vehicleInfoCol: {
    flex: 1,
    gap: 4,
  },
  vehicleNameText: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  etaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  etaText: {
    fontSize: 12,
    fontWeight: '600',
  },
  bookBtn: {
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: 'bold',
  },
});
