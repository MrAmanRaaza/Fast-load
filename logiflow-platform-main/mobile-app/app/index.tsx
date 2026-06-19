import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  ScrollView, Dimensions, Image, Animated, ActivityIndicator,
  KeyboardAvoidingView, Platform,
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
import { useToast } from '../context/ToastContext';

const { width } = Dimensions.get('window');

export default function LoginScreen() {
  const { theme, toggleTheme } = useAppTheme();
  const { login, session } = useAuth();
  const { t } = useLanguage();
  const { showToast } = useToast();

  // Screen State
  const [role, setRole] = useState<'driver' | 'shipper'>('driver');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [otpMode, setOtpMode] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  // Loading & Error States
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpTimer, setOtpTimer] = useState(0);

  // Focus States for styling inputs
  const [phoneFocused, setPhoneFocused] = useState(false);
  const [passFocused, setPassFocused] = useState(false);

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const [isSplashing, setIsSplashing] = useState(true);
  const splashOpacity = useRef(new Animated.Value(1)).current;

  // Initial Splash Delay
  useEffect(() => {
    const timer = setTimeout(() => {
      Animated.timing(splashOpacity, {
        toValue: 0,
        duration: 500,
        useNativeDriver: Platform.OS !== 'web',
      }).start(() => {
        setIsSplashing(false);
        // Start Login Form Animations
        Animated.parallel([
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 600,
            useNativeDriver: Platform.OS !== 'web',
          }),
          Animated.timing(slideAnim, {
            toValue: 0,
            duration: 600,
            useNativeDriver: Platform.OS !== 'web',
          })
        ]).start();
      });
    }, 1500); // 1.5 seconds splash

    return () => clearTimeout(timer);
  }, []);

  // Timer for OTP resend
  useEffect(() => {
    let interval: any;
    if (otpTimer > 0) {
      interval = setInterval(() => {
        setOtpTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [otpTimer]);

  const handleSendOTP = () => {
    if (phone.length < 10) {
      showToast(t('invalidPhone'), 'error');
      setErrorMessage(t('invalidPhone'));
      return;
    }
    setErrorMessage('');
    setOtpSent(true);
    setOtpTimer(30);
    showToast(`${t('otpSentMessage')} +91 ${phone}`, 'success');
  };

  const handleAutofill = (selectedRole: 'driver' | 'shipper') => {
    setRole(selectedRole);
    if (selectedRole === 'driver') {
      setPhone('9876543210');
      setPassword('driver123');
    } else {
      setPhone('9988776655');
      setPassword('shipper123');
    }
    setErrorMessage('');
  };

  const handleLogin = async () => {
    setErrorMessage('');
    
    // Basic validation
    if (phone.length < 10) {
      showToast(t('invalidPhone'), 'error');
      setErrorMessage(t('invalidPhone'));
      return;
    }

    if (otpMode) {
      if (!otpSent) {
        showToast(t('sendOtpFirst'), 'error');
        setErrorMessage(t('sendOtpFirst'));
        return;
      }
      if (password.length < 4) {
        showToast(t('invalidOtp'), 'error');
        setErrorMessage(t('invalidOtp'));
        return;
      }
    } else {
      if (password.length < 6) {
        showToast(t('invalidPassword'), 'error');
        setErrorMessage(t('invalidPassword'));
        return;
      }
    }

    setIsLoading(true);
    try {
      const success = await login(phone, role);
      if (success) {
        showToast(role === 'driver' ? "Driver Access Authorized" : "Shipper Access Authorized", "success");
        router.replace('/portal-select');
      } else {
        showToast(t('authFailed'), 'error');
        setErrorMessage(t('authFailed'));
      }
    } catch (err) {
      showToast(t('somethingWrong'), 'error');
      setErrorMessage(t('somethingWrong'));
    } finally {
      setIsLoading(false);
    }
  };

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
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={{ flex: 1 }}
          >
            <ScrollView
              contentContainerStyle={styles.scroll}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              {/* Header */}
              <View style={styles.header}>
                <LanguagePicker />
                <Text style={[styles.titleText, { color: theme.text }]}>{t('signIn')}</Text>
                
                {/* Theme Toggle Button */}
                <TouchableOpacity
                  style={[
                    styles.themeToggleBtn,
                    {
                      backgroundColor: theme.headerBtnBg,
                      borderColor: theme.headerBtnBorder,
                    }
                  ]}
                  onPress={toggleTheme}
                  activeOpacity={0.8}
                >
                  <Ionicons
                    name={theme.isDark ? 'sunny' : 'moon'}
                    size={20}
                    color={theme.isDark ? '#00D4AA' : '#1E3EF0'}
                  />
                </TouchableOpacity>
              </View>

              {/* Animated Login Form Wrapper */}
              <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }], flex: 1 }}>
                
                {/* Branding Section */}
                <View style={styles.brandSection}>
                  <View style={[
                    styles.logoBadge,
                    {
                      backgroundColor: '#FFFFFF',
                      borderColor: theme.isDark ? 'rgba(255, 255, 255, 0.15)' : '#D6DCFF',
                      borderWidth: 1.5,
                    }
                  ]}>
                    <Image
                      source={require('../assets/images/truck_logo_new.png')}
                      resizeMode="cover"
                      style={{ width: '100%', height: '100%' }}
                    />
                  </View>
                  <Text style={[styles.brandName, { color: theme.text }]}>
                    <Text style={{ color: theme.isDark ? '#00D4AA' : '#1E3EF0', fontWeight: '900' }}>Fast</Text>
                    <Text style={{ fontWeight: '500' }}>Load</Text>
                  </Text>
                  <Text style={[styles.brandTagline, { color: theme.textSecondary }]}>
                    {t('brandTagline')}
                  </Text>
                </View>

                {/* Role Picker Tabs */}
                <View style={[
                  styles.tabContainer,
                  { backgroundColor: theme.isDark ? 'rgba(255, 255, 255, 0.03)' : '#E8EBFD', borderColor: theme.cardBorder }
                ]}>
                  <AnimatedButton
                    style={[
                      styles.tab,
                      role === 'driver' && {
                        backgroundColor: theme.isDark ? '#00D4AA' : '#1E3EF0',
                        ...Platform.select({
                          ios: {
                            shadowColor: theme.isDark ? '#00D4AA' : '#1E3EF0',
                            shadowOpacity: 0.2,
                            shadowOffset: { width: 0, height: 4 },
                            shadowRadius: 8,
                          },
                          android: {
                            elevation: 4,
                          },
                          web: {
                            boxShadow: theme.isDark ? '0px 4px 8px rgba(0, 212, 170, 0.2)' : '0px 4px 8px rgba(30, 62, 240, 0.2)',
                          },
                        }),
                      }
                    ]}
                    onPress={() => handleAutofill('driver')}
                  >
                    <Ionicons 
                      name="bus-outline" 
                      size={18} 
                      color={role === 'driver' ? '#FFFFFF' : theme.textSecondary} 
                    />
                    <Text style={[
                      styles.tabText, 
                      { color: role === 'driver' ? '#FFFFFF' : theme.textSecondary }
                    ]}>
                      {t('driver')}
                    </Text>
                  </AnimatedButton>

                  <AnimatedButton
                    style={[
                      styles.tab,
                      role === 'shipper' && {
                        backgroundColor: theme.isDark ? '#00D4AA' : '#1E3EF0',
                        ...Platform.select({
                          ios: {
                            shadowColor: theme.isDark ? '#00D4AA' : '#1E3EF0',
                            shadowOpacity: 0.2,
                            shadowOffset: { width: 0, height: 4 },
                            shadowRadius: 8,
                          },
                          android: {
                            elevation: 4,
                          },
                          web: {
                            boxShadow: theme.isDark ? '0px 4px 8px rgba(0, 212, 170, 0.2)' : '0px 4px 8px rgba(30, 62, 240, 0.2)',
                          },
                        }),
                      }
                    ]}
                    onPress={() => handleAutofill('shipper')}
                  >
                    <Ionicons 
                      name="business-outline" 
                      size={18} 
                      color={role === 'shipper' ? '#FFFFFF' : theme.textSecondary} 
                    />
                    <Text style={[
                      styles.tabText, 
                      { color: role === 'shipper' ? '#FFFFFF' : theme.textSecondary }
                    ]}>
                      {t('shipper')}
                    </Text>
                  </AnimatedButton>
                </View>

                {/* Input Fields Card */}
                <View style={[
                  styles.card,
                  {
                    backgroundColor: theme.cardBg,
                    borderColor: theme.cardBorder,
                  }
                ]}>
                  {errorMessage ? (
                    <View style={styles.errorContainer}>
                      <Ionicons name="alert-circle-outline" size={18} color="#E74C3C" />
                      <Text style={styles.errorText}>{errorMessage}</Text>
                    </View>
                  ) : null}

                  {/* Phone Input */}
                  <Text style={[styles.inputLabel, { color: theme.textSecondary }]}>{t('phonePlaceholder')}</Text>
                  <View style={[
                    styles.inputContainer,
                    { 
                      borderColor: phoneFocused ? (theme.isDark ? '#00D4AA' : '#1E3EF0') : theme.cardBorder,
                      backgroundColor: theme.isDark ? 'rgba(255,255,255,0.02)' : '#F9FAFC'
                    }
                  ]}>
                    <Ionicons name="call-outline" size={20} color={theme.textSecondary} style={{ marginRight: 8 }} />
                    <Text style={[styles.countryPrefix, { color: theme.text }]}>+91</Text>
                    <TextInput
                      style={[styles.textInput, { color: theme.text }]}
                      placeholder={t('phonePlaceholder')}
                      placeholderTextColor={theme.isDark ? '#555A68' : '#A0A5B1'}
                      keyboardType="phone-pad"
                      maxLength={10}
                      value={phone}
                      onChangeText={(val) => setPhone(val.replace(/[^0-9]/g, ''))}
                      onFocus={() => setPhoneFocused(true)}
                      onBlur={() => setPhoneFocused(false)}
                    />
                  </View>

                  {/* Password / OTP Input */}
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 16 }}>
                    <Text style={[styles.inputLabel, { color: theme.textSecondary }]}>
                      {otpMode ? t('otpLabel') : t('passwordLabel')}
                    </Text>
                    <TouchableOpacity onPress={() => {
                      setOtpMode(!otpMode);
                      setPassword('');
                      setOtpSent(false);
                      setErrorMessage('');
                    }}>
                      <Text style={[styles.switchModeText, { color: theme.isDark ? '#00D4AA' : '#1E3EF0' }]}>
                        {otpMode ? t('passwordMode') : t('otpMode')}
                      </Text>
                    </TouchableOpacity>
                  </View>

                  <View style={[
                    styles.inputContainer,
                    { 
                      borderColor: passFocused ? (theme.isDark ? '#00D4AA' : '#1E3EF0') : theme.cardBorder,
                      backgroundColor: theme.isDark ? 'rgba(255,255,255,0.02)' : '#F9FAFC'
                    }
                  ]}>
                    <Ionicons 
                      name={otpMode ? 'mail-open-outline' : 'lock-closed-outline'} 
                      size={20} 
                      color={theme.textSecondary} 
                      style={{ marginRight: 8 }} 
                    />
                    <TextInput
                      style={[styles.textInput, { color: theme.text }]}
                      placeholder={otpMode ? t('invalidOtp') : t('passwordPlaceholder')}
                      placeholderTextColor={theme.isDark ? '#555A68' : '#A0A5B1'}
                      secureTextEntry={!otpMode && !showPassword}
                      keyboardType={otpMode ? 'number-pad' : 'default'}
                      maxLength={otpMode ? 4 : 30}
                      value={password}
                      onChangeText={setPassword}
                      onFocus={() => setPassFocused(true)}
                      onBlur={() => setPassFocused(false)}
                    />
                    
                    {otpMode ? (
                      <AnimatedButton 
                        style={[
                          styles.otpSendBtn, 
                          { backgroundColor: otpTimer > 0 ? theme.pillBg : (theme.isDark ? '#00D4AA' : '#1E3EF0') }
                        ]}
                        disabled={otpTimer > 0}
                        onPress={handleSendOTP}
                      >
                        <Text style={[
                          styles.otpSendText, 
                          { color: otpTimer > 0 ? theme.textSecondary : '#FFFFFF' }
                        ]}>
                          {otpTimer > 0 ? `Resend (${otpTimer}s)` : otpSent ? t('sendOtp') : t('sendOtp')}
                        </Text>
                      </AnimatedButton>
                    ) : (
                      <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                        <Ionicons 
                          name={showPassword ? 'eye-off-outline' : 'eye-outline'} 
                          size={20} 
                          color={theme.textSecondary} 
                        />
                      </TouchableOpacity>
                    )}
                  </View>

                  {otpMode && otpSent && (
                    <Text style={[styles.otpHelpText, { color: '#00D4AA' }]}>
                      ✓ {t('otpSentMessage')} +91 {phone}
                    </Text>
                  )}

                  {/* Remember Me / Forgot Password */}
                  {!otpMode && (
                    <View style={styles.actionsRow}>
                      <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                        <Ionicons name="checkbox-outline" size={18} color={theme.isDark ? '#00D4AA' : '#1E3EF0'} />
                        <Text style={[styles.rememberMeText, { color: theme.textSecondary }]}>{t('rememberMe')}</Text>
                      </TouchableOpacity>
                      <TouchableOpacity>
                        <Text style={[styles.forgotText, { color: theme.isDark ? '#00D4AA' : '#1E3EF0' }]}>
                          {t('forgotPassword')}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  )}

                  {/* Submit Button */}
                  <AnimatedButton
                    style={[
                      styles.submitBtn,
                      Platform.OS !== 'web'
                        ? { shadowColor: theme.isDark ? '#00D4AA' : '#1E3EF0' }
                        : { boxShadow: theme.isDark ? '0px 6px 12px rgba(0, 212, 170, 0.25)' : '0px 6px 12px rgba(30, 62, 240, 0.25)' }
                    ]}
                    onPress={handleLogin}
                    disabled={isLoading}
                  >
                    <LinearGradient
                      colors={theme.isDark ? ['#00D4AA', '#00A887'] : ['#1E3EF0', '#0B22A8']}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={styles.gradientBtn}
                    >
                      {isLoading ? (
                        <ActivityIndicator color="#FFFFFF" size="small" />
                      ) : (
                        <>
                          <Text style={styles.submitText}>{t('secureSignIn')}</Text>
                          <Ionicons name="arrow-forward" size={18} color="#FFFFFF" style={{ marginLeft: 6 }} />
                        </>
                      )}
                    </LinearGradient>
                  </AnimatedButton>
                </View>

                <View style={[
                  styles.demoHelper,
                  { 
                    backgroundColor: theme.isDark ? 'rgba(0, 212, 170, 0.06)' : '#EBFDF9',
                    borderColor: theme.isDark ? 'rgba(0, 212, 170, 0.15)' : '#BCEFE4'
                  }
                ]}>
                  <Text style={[styles.demoTitle, { color: theme.isDark ? '#00D4AA' : '#00A887' }]}>
                    💡 {t('quickAutofill')}
                  </Text>
                  <View style={styles.demoButtons}>
                    <AnimatedButton 
                      style={[styles.demoBtn, { backgroundColor: theme.cardBg, borderColor: theme.cardBorder }]}
                      onPress={() => handleAutofill('driver')}
                    >
                      <Text style={[styles.demoBtnText, { color: theme.text }]}>{t('driver')}</Text>
                    </AnimatedButton>
                    <AnimatedButton 
                      style={[styles.demoBtn, { backgroundColor: theme.cardBg, borderColor: theme.cardBorder }]}
                      onPress={() => handleAutofill('shipper')}
                    >
                      <Text style={[styles.demoBtnText, { color: theme.text }]}>{t('shipper')}</Text>
                    </AnimatedButton>
                  </View>
                </View>

                {/* Footer Note */}
                <Text style={[styles.footerNote, { color: theme.textSecondary }]}>
                  By signing in, you agree to FastLoad's Terms of Service and Privacy Policy.
                </Text>

              </Animated.View>
            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </View>

      {/* Animated Splash Screen Overlay */}
      {isSplashing && (
        <Animated.View style={[
          StyleSheet.absoluteFillObject,
          {
            backgroundColor: '#FFFFFF', // Clean start
            justifyContent: 'center',
            alignItems: 'center',
            opacity: splashOpacity,
            zIndex: 9999,
          }
        ]}>
          <View style={{ alignItems: 'center', gap: 20 }}>
            {/* Logo Image */}
            <View style={{
              width: 140,
              height: 140,
              borderRadius: 36,
              backgroundColor: '#FFFFFF',
              borderColor: '#D6DCFF',
              borderWidth: 2,
              shadowColor: '#1E3EF0',
              shadowOpacity: 0.1,
              shadowOffset: { width: 0, height: 8 },
              shadowRadius: 16,
              elevation: 4,
              overflow: 'hidden',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
              <Image
                source={require('../assets/images/truck_logo_new.png')}
                resizeMode="cover"
                style={{ width: '100%', height: '100%' }}
              />
            </View>

            {/* Brand Title */}
            <View style={{ alignItems: 'center', gap: 4 }}>
              <Text style={{ fontSize: 32, letterSpacing: 0.5 }}>
                <Text style={{ color: '#1E3EF0', fontWeight: '900' }}>Fast</Text>
                <Text style={{ color: '#080A1A', fontWeight: '500' }}>Load</Text>
              </Text>
              <Text style={{ fontSize: 13, color: '#7E8BAB', fontWeight: '600' }}>
                Next-Gen Logistics Platform
              </Text>
            </View>

            {/* Loading Indicator */}
            <View style={{ marginTop: 40 }}>
              <ActivityIndicator size="small" color="#1E3EF0" />
            </View>
          </View>
        </Animated.View>
      )}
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
    paddingTop: 16,
    paddingBottom: 8,
  },
  titleText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  themeToggleBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  brandSection: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 28,
  },
  logoBadge: {
    width: 72,
    height: 72,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#1E3EF0',
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 4 },
        shadowRadius: 8,
      },
      android: {
        elevation: 3,
      },
      web: {
        boxShadow: '0px 4px 8px rgba(30, 62, 240, 0.1)',
      },
    }),
    overflow: 'hidden',
    marginBottom: 12,
  },
  brandName: {
    fontSize: 26,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  brandTagline: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
  },

  tabContainer: {
    flexDirection: 'row',
    borderRadius: 16,
    padding: 4,
    borderWidth: 1,
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
    borderRadius: 12,
  },
  tabText: {
    fontSize: 13,
    fontWeight: '700',
  },

  card: {
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    ...Platform.select({
      ios: {
        shadowOffset: { width: 0, height: 10 },
        shadowRadius: 20,
        shadowOpacity: 0.05,
      },
      android: {
        elevation: 4,
      },
      web: {
        boxShadow: '0px 10px 20px rgba(0, 0, 0, 0.05)',
      },
    }),
    marginBottom: 20,
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FFF1F0',
    borderColor: '#FADBD8',
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  errorText: {
    color: '#E74C3C',
    fontSize: 13,
    fontWeight: '600',
    flex: 1,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 8,
  },
  switchModeText: {
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 52,
  },
  countryPrefix: {
    fontSize: 15,
    fontWeight: '700',
    marginRight: 6,
  },
  textInput: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    height: '100%',
  },
  otpSendBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  otpSendText: {
    fontSize: 11,
    fontWeight: '700',
  },
  otpHelpText: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 6,
    marginLeft: 4,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 8,
  },
  rememberMeText: {
    fontSize: 13,
    fontWeight: '600',
  },
  forgotText: {
    fontSize: 13,
    fontWeight: '700',
  },
  submitBtn: {
    marginTop: 20,
    borderRadius: 14,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowOpacity: 0.25,
        shadowOffset: { width: 0, height: 6 },
        shadowRadius: 12,
      },
      android: {
        elevation: 5,
      },
      web: {
        // boxShadow is handled inline dynamically based on theme
      },
    }),
  },
  gradientBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 52,
  },
  submitText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },

  demoHelper: {
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    marginBottom: 20,
  },
  demoTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  demoButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  demoBtn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
  },
  demoBtnText: {
    fontSize: 12,
    fontWeight: '700',
  },

  footerNote: {
    textAlign: 'center',
    fontSize: 11,
    lineHeight: 16,
    marginVertical: 10,
    fontWeight: '500',
    paddingHorizontal: 10,
  },
});
