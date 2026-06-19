import { Tabs } from 'expo-router';
import { StyleSheet, View, Text, Platform } from 'react-native';
import { Colors } from '../../constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLanguage } from '../../context/LanguageContext';

export default function ShipperLayout() {
  const { t, locale } = useLanguage();
  return (
    <Tabs
      key={locale}
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: '#FFFFFF',
        tabBarInactiveTintColor: '#8E94A3',
        tabBarShowLabel: false,
        tabBarIcon: ({ color, focused }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'home-outline';

          if (route.name === 'index') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'book') {
            iconName = focused ? 'cube' : 'cube-outline';
          } else if (route.name === 'tracking') {
            iconName = focused ? 'map' : 'map-outline';
          } else if (route.name === 'invoices') {
            iconName = focused ? 'wallet' : 'wallet-outline';
          } else if (route.name === 'profile') {
            iconName = focused ? 'person' : 'person-outline';
          }

          if (focused) {
            return (
              <LinearGradient
                colors={['#1E3EF0', '#00D4AA']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.activeTabItem}
              >
                <Ionicons name={iconName} size={18} color="#FFFFFF" />
                <Text style={styles.activeTabText}>
                  {route.name === 'index' ? t('homeTab') :
                   route.name === 'book' ? t('bookTab') :
                   route.name === 'tracking' ? t('trackTab') :
                   route.name === 'invoices' ? t('billsTab') : t('profileTab')}
                </Text>
              </LinearGradient>
            );
          }

          return <Ionicons name={iconName} size={22} color="#8E94A3" />;
        },
      })}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="book" />
      <Tabs.Screen name="tracking" />
      <Tabs.Screen name="invoices" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    bottom: 24,
    left: 20,
    right: 20,
    backgroundColor: '#0D112B',
    borderRadius: 32,
    height: 68,
    borderTopWidth: 0,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    ...Platform.select({
      ios: {
        shadowColor: '#1E3EF0',
        shadowOpacity: 0.2,
        shadowOffset: { width: 0, height: 8 },
        shadowRadius: 16,
      },
      android: {
        elevation: 8,
      },
      web: {
        boxShadow: '0px 8px 16px rgba(30, 62, 240, 0.2)',
      },
    }),
    paddingHorizontal: 12,
  },
  activeTabItem: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 24,
    paddingVertical: 8,
    paddingHorizontal: 14,
    gap: 6,
  },
  activeTabText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },
});
