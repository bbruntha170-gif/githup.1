import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  Animated,
  Dimensions,
} from 'react-native';

interface SignUpScreenProps {
  onSignUp: () => void;
  onBackToLogin: () => void;
}

const { width } = Dimensions.get('window');

const SignUpScreen = ({ onSignUp, onBackToLogin }: SignUpScreenProps) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [agreedTerms, setAgreedTerms] = useState(false);

  const [focusedField, setFocusedField] = useState<string | null>(null);

  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const cardFade = useRef(new Animated.Value(0)).current;
  const cardSlide = useRef(new Animated.Value(50)).current;
  const ring1Rotate = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 700,
        useNativeDriver: true,
      }),
    ]).start();

    setTimeout(() => {
      Animated.parallel([
        Animated.spring(cardSlide, {
          toValue: 0,
          tension: 40,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.timing(cardFade, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ]).start();
    }, 300);

    Animated.loop(
      Animated.timing(ring1Rotate, {
        toValue: 1,
        duration: 35000,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  const ringSpin = ring1Rotate.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  // Password strength
  const getPasswordStrength = () => {
    if (!password) return { label: '', color: '#EAE1DF', width: '0%' };
    if (password.length < 4) return { label: 'Weak', color: '#E53935', width: '25%' };
    if (password.length < 6) return { label: 'Fair', color: '#FB8C00', width: '50%' };
    if (password.length < 8) return { label: 'Good', color: '#43A047', width: '75%' };
    return { label: 'Strong', color: '#2E7D32', width: '100%' };
  };

  const strength = getPasswordStrength();

  const handleSignUp = () => {
    if (!fullName.trim()) {
      Alert.alert('Required', 'Please enter your full name.');
      return;
    }
    if (!email.trim()) {
      Alert.alert('Required', 'Please enter your email address.');
      return;
    }
    if (!phone.trim()) {
      Alert.alert('Required', 'Please enter your phone number.');
      return;
    }
    if (!password.trim() || password.length < 4) {
      Alert.alert('Required', 'Password must be at least 4 characters.');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Mismatch', 'Passwords do not match. Please try again.');
      return;
    }
    if (!agreedTerms) {
      Alert.alert('Terms', 'Please agree to the Terms & Privacy Policy to continue.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      Alert.alert(
        '🎉 Account Created!',
        `Welcome to Mehandi, ${fullName.trim()}! Your account has been created successfully.`,
        [{ text: 'Continue', onPress: onSignUp }]
      );
    }, 1500);
  };

  const renderInput = (
    icon: string,
    label: string,
    fieldKey: string,
    value: string,
    onChangeText: (t: string) => void,
    placeholder: string,
    options?: {
      secureTextEntry?: boolean;
      showToggle?: boolean;
      showState?: boolean;
      onToggle?: () => void;
      keyboardType?: any;
      autoCapitalize?: any;
    }
  ) => (
    <View style={styles.inputGroup}>
      <Text style={styles.label}>{label}</Text>
      <View
        style={[
          styles.inputWrapper,
          focusedField === fieldKey && styles.inputWrapperFocused,
        ]}
      >
        <Text style={styles.inputIcon}>{icon}</Text>
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor="#B8989D"
          value={value}
          onChangeText={onChangeText}
          onFocus={() => setFocusedField(fieldKey)}
          onBlur={() => setFocusedField(null)}
          secureTextEntry={options?.secureTextEntry && !options?.showState}
          keyboardType={options?.keyboardType || 'default'}
          autoCapitalize={options?.autoCapitalize || 'none'}
        />
        {options?.showToggle && (
          <TouchableOpacity onPress={options.onToggle} style={styles.eyeButton}>
            <Text style={styles.eyeIcon}>{options.showState ? '👁️' : '👁️‍🗨️'}</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <StatusBar backgroundColor="#2D0810" barStyle="light-content" />
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Animated Background Ring */}
        <Animated.View
          style={[styles.bgRing1, { transform: [{ rotate: ringSpin }] }]}
        />
        <View style={styles.bgRing2} />

        <View style={styles.content}>
          {/* Header */}
          <Animated.View
            style={[
              styles.headerContainer,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <View style={styles.logoRow}>
              <View style={styles.miniLogo}>
                <Text style={styles.miniLogoIcon}>🌿</Text>
              </View>
              <View>
                <Text style={styles.headerTitle}>Create Account</Text>
                <Text style={styles.headerSubtitle}>Join the Mehandi community</Text>
              </View>
            </View>
          </Animated.View>

          {/* Sign Up Card */}
          <Animated.View
            style={[
              styles.card,
              {
                opacity: cardFade,
                transform: [{ translateY: cardSlide }],
              },
            ]}
          >
            <View style={styles.cardAccent} />

            {/* Step Indicator */}
            <View style={styles.stepsRow}>
              <View style={[styles.stepDot, styles.stepDotActive]} />
              <View style={[styles.stepLine, styles.stepLineActive]} />
              <View style={[styles.stepDot, styles.stepDotActive]} />
              <View style={[styles.stepLine, styles.stepLineActive]} />
              <View style={[styles.stepDot, styles.stepDotActive]} />
            </View>
            <Text style={styles.stepLabel}>Complete your profile details</Text>

            {/* Full Name */}
            {renderInput('👤', 'FULL NAME', 'name', fullName, setFullName, 'Enter your full name', {
              autoCapitalize: 'words',
            })}

            {/* Email */}
            {renderInput('✉️', 'EMAIL ADDRESS', 'email', email, setEmail, 'you@example.com', {
              keyboardType: 'email-address',
            })}

            {/* Phone */}
            {renderInput('📱', 'PHONE NUMBER', 'phone', phone, setPhone, '+91 98765 43210', {
              keyboardType: 'phone-pad',
            })}

            {/* Password */}
            {renderInput('🔒', 'PASSWORD', 'password', password, setPassword, 'Create a password', {
              secureTextEntry: true,
              showToggle: true,
              showState: showPassword,
              onToggle: () => setShowPassword(!showPassword),
            })}

            {/* Password Strength */}
            {password.length > 0 && (
              <View style={styles.strengthContainer}>
                <View style={styles.strengthBarBg}>
                  <View
                    style={[
                      styles.strengthBarFill,
                      { width: strength.width as any, backgroundColor: strength.color },
                    ]}
                  />
                </View>
                <Text style={[styles.strengthLabel, { color: strength.color }]}>
                  {strength.label}
                </Text>
              </View>
            )}

            {/* Confirm Password */}
            {renderInput('🔐', 'CONFIRM PASSWORD', 'confirm', confirmPassword, setConfirmPassword, 'Re-enter your password', {
              secureTextEntry: true,
              showToggle: true,
              showState: showConfirm,
              onToggle: () => setShowConfirm(!showConfirm),
            })}

            {/* Terms */}
            <TouchableOpacity
              style={styles.termsRow}
              onPress={() => setAgreedTerms(!agreedTerms)}
              activeOpacity={0.7}
            >
              <View style={[styles.checkbox, agreedTerms && styles.checkboxChecked]}>
                {agreedTerms && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <Text style={styles.termsText}>
                I agree to the <Text style={styles.termsLink}>Terms of Service</Text> and{' '}
                <Text style={styles.termsLink}>Privacy Policy</Text>
              </Text>
            </TouchableOpacity>

            {/* Sign Up Button */}
            <TouchableOpacity
              style={[styles.button, isLoading && styles.buttonLoading]}
              onPress={handleSignUp}
              activeOpacity={0.85}
              disabled={isLoading}
            >
              <Text style={styles.buttonText}>
                {isLoading ? '⏳ Creating Account...' : '🌟 Create My Account'}
              </Text>
            </TouchableOpacity>

            {/* Divider */}
            <View style={styles.orDivider}>
              <View style={styles.orLine} />
              <Text style={styles.orText}>OR SIGN UP WITH</Text>
              <View style={styles.orLine} />
            </View>

            {/* Social Buttons */}
            <View style={styles.socialRow}>
              <TouchableOpacity style={styles.socialButton} onPress={onSignUp}>
                <Text style={styles.socialIcon}>G</Text>
                <Text style={styles.socialText}>Google</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.socialButton} onPress={onSignUp}>
                <Text style={styles.socialIcon}>f</Text>
                <Text style={styles.socialText}>Facebook</Text>
              </TouchableOpacity>
            </View>

            {/* Back to Login */}
            <View style={styles.loginRow}>
              <Text style={styles.loginText}>Already have an account? </Text>
              <TouchableOpacity onPress={onBackToLogin}>
                <Text style={styles.loginLink}>Sign In</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>

          {/* Footer */}
          <Text style={styles.footerText}>
            🔒 Your data is secure and encrypted
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2D0810',
  },
  scrollContainer: {
    flexGrow: 1,
    paddingVertical: Platform.OS === 'ios' ? 60 : 40,
  },
  bgRing1: {
    position: 'absolute',
    top: -60,
    right: -60,
    width: 240,
    height: 240,
    borderRadius: 120,
    borderWidth: 1.5,
    borderColor: 'rgba(212, 175, 55, 0.1)',
    borderStyle: 'dashed',
  },
  bgRing2: {
    position: 'absolute',
    bottom: -100,
    left: -100,
    width: 300,
    height: 300,
    borderRadius: 150,
    borderWidth: 2,
    borderColor: 'rgba(212, 175, 55, 0.06)',
  },
  content: {
    paddingHorizontal: 24,
  },
  headerContainer: {
    marginBottom: 24,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  miniLogo: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#4A0D1B',
    borderWidth: 1.5,
    borderColor: '#D4AF37',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
    shadowColor: '#D4AF37',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  miniLogoIcon: {
    fontSize: 22,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: '#FFFFFF',
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    textShadowColor: 'rgba(212, 175, 55, 0.2)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#D4AF37',
    fontWeight: '600',
    marginTop: 2,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    paddingHorizontal: 24,
    paddingVertical: 28,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.35,
    shadowRadius: 24,
    elevation: 12,
    overflow: 'hidden',
  },
  cardAccent: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 4,
    backgroundColor: '#D4AF37',
  },
  stepsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
    marginTop: 4,
  },
  stepDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#EAE1DF',
    borderWidth: 1.5,
    borderColor: '#EAE1DF',
  },
  stepDotActive: {
    backgroundColor: '#D4AF37',
    borderColor: '#D4AF37',
  },
  stepLine: {
    width: 30,
    height: 2,
    backgroundColor: '#EAE1DF',
    marginHorizontal: 4,
  },
  stepLineActive: {
    backgroundColor: '#D4AF37',
  },
  stepLabel: {
    fontSize: 11,
    color: '#8C777A',
    textAlign: 'center',
    marginBottom: 20,
  },
  inputGroup: {
    marginBottom: 14,
  },
  label: {
    fontSize: 10,
    fontWeight: '800',
    color: '#4A0D1B',
    letterSpacing: 1.5,
    marginBottom: 6,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FBF7F5',
    borderWidth: 1.5,
    borderColor: '#EAE1DF',
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 50,
  },
  inputWrapperFocused: {
    borderColor: '#D4AF37',
    backgroundColor: '#FFFFFF',
    shadowColor: '#D4AF37',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 2,
  },
  inputIcon: {
    fontSize: 15,
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: '#2A1115',
    paddingVertical: 0,
  },
  eyeButton: {
    padding: 4,
  },
  eyeIcon: {
    fontSize: 15,
  },
  strengthContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: -8,
    marginBottom: 14,
    paddingHorizontal: 2,
  },
  strengthBarBg: {
    flex: 1,
    height: 4,
    backgroundColor: '#EAE1DF',
    borderRadius: 2,
    marginRight: 10,
    overflow: 'hidden',
  },
  strengthBarFill: {
    height: '100%',
    borderRadius: 2,
  },
  strengthLabel: {
    fontSize: 10,
    fontWeight: '700',
  },
  termsRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
    marginTop: 4,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#EAE1DF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    marginTop: 1,
  },
  checkboxChecked: {
    backgroundColor: '#4A0D1B',
    borderColor: '#D4AF37',
  },
  checkmark: {
    color: '#D4AF37',
    fontSize: 13,
    fontWeight: '900',
  },
  termsText: {
    flex: 1,
    fontSize: 12,
    color: '#8C777A',
    lineHeight: 18,
  },
  termsLink: {
    color: '#4A0D1B',
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
  button: {
    backgroundColor: '#4A0D1B',
    borderWidth: 1.5,
    borderColor: '#D4AF37',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    shadowColor: '#4A0D1B',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 6,
  },
  buttonLoading: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#D4AF37',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  orDivider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 18,
  },
  orLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#EAE1DF',
  },
  orText: {
    fontSize: 9,
    color: '#8C777A',
    fontWeight: '700',
    marginHorizontal: 12,
    letterSpacing: 1,
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  socialButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FBF7F5',
    borderWidth: 1,
    borderColor: '#EAE1DF',
    borderRadius: 12,
    paddingVertical: 12,
    gap: 8,
  },
  socialIcon: {
    fontSize: 15,
    fontWeight: '900',
    color: '#4A0D1B',
  },
  socialText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4A3B3D',
  },
  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 18,
  },
  loginText: {
    fontSize: 13,
    color: '#8C777A',
  },
  loginLink: {
    fontSize: 13,
    color: '#4A0D1B',
    fontWeight: '800',
    textDecorationLine: 'underline',
  },
  footerText: {
    fontSize: 11,
    color: 'rgba(212, 175, 55, 0.5)',
    textAlign: 'center',
    marginTop: 20,
    fontStyle: 'italic',
  },
});

export default SignUpScreen;
