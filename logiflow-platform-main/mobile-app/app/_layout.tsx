import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StyleSheet, Platform } from 'react-native';

// Suppress react-native-web "shadow*" deprecation warnings in the browser console
if (Platform.OS === 'web') {
  const originalWarn = console.warn;
  console.warn = (...args) => {
    const msg = args.join(' ');
    if (msg.includes('shadow') && msg.includes('boxShadow')) {
      return;
    }
    originalWarn(...args);
  };
}
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider, useAppTheme } from '../context/ThemeContext';
import { AuthProvider } from '../context/AuthContext';
import { LanguageProvider } from '../context/LanguageContext';
import { ToastProvider } from '../context/ToastContext';


function MainLayout() {
  const { theme } = useAppTheme();
  return (
    <GestureHandlerRootView style={styles.container}>
      <StatusBar style={theme.statusBar} backgroundColor={theme.isDark ? '#080A1A' : '#F5F6FA'} />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="portal-select" />
        <Stack.Screen name="driver" />
        <Stack.Screen name="shipper" />
      </Stack>
    </GestureHandlerRootView>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <LanguageProvider>
          <AuthProvider>
            <ToastProvider>
              <MainLayout />
            </ToastProvider>
          </AuthProvider>
        </LanguageProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}


const styles = StyleSheet.create({
  container: { flex: 1 },
});
