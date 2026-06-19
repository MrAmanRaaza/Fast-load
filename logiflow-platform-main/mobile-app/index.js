// Suppress react-native-web deprecation warnings before any modules are loaded
if (typeof window !== 'undefined') {
  const originalWarn = console.warn;
  console.warn = (...args) => {
    const msg = args.map(arg => typeof arg === 'string' ? arg : String(arg)).join(' ');
    if (
      msg.includes('shadow') ||
      msg.includes('boxShadow') ||
      msg.includes('pointerEvents')
    ) {
      // Suppress specific deprecated React Native Web warnings
      return;
    }
    originalWarn(...args);
  };
}

// Now load the main Expo Router entry point
import 'expo-router/entry';
