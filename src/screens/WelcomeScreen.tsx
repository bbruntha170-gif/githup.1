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
} from 'react-native';

interface WelcomeScreenProps {
  onContinue: (name: string) => void;
}

const WelcomeScreen = ({ onContinue }: WelcomeScreenProps) => {
  const [name, setName] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const cardFade = useRef(new Animated.Value(0)).current;
  const cardSlide = useRef(new Animated.Value(50)).current;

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
  }, []);

  const handleStart = () => {
    if (!name.trim()) {
      Alert.alert('Welcome', 'Please enter your name to explore the designs.');
      return;
    }
    onContinue(name.trim());
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <StatusBar backgroundColor="#4A0D1B" barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
        
        {/* Background Decorative Mandala Rings */}
        <View style={styles.bgRing1} />
        <View style={styles.bgRing2} />

        <View style={styles.content}>
          {/* Logo Section */}
          <Animated.View
            style={[
              styles.logoContainer,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <View style={styles.logoOuterRing}>
              <View style={styles.logoInnerRing}>
                <Text style={styles.logoIcon}>💮</Text>
              </View>
            </View>
            <Text style={styles.brandTitle}>Mehandi</Text>
            <Text style={styles.brandSubtitle}>EXQUISITE HENNA ARTISTRY</Text>
          </Animated.View>

          {/* Welcome Card */}
          <Animated.View
            style={[
              styles.card,
              {
                opacity: cardFade,
                transform: [{ translateY: cardSlide }],
              },
            ]}
          >
            <Text style={styles.welcomeText}>Welcome Art Lover 🎨</Text>
            <Text style={styles.cardSubText}>Enter your name to unlock hundreds of bridal, Arabic, and minimalist mehndi designs.</Text>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Your Name</Text>
              <TextInput
                style={[
                  styles.input,
                  isFocused && styles.inputFocused
                ]}
                placeholder="Enter your name"
                placeholderTextColor="#C5A0A9"
                value={name}
                onChangeText={setName}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                autoCapitalize="words"
              />
            </View>

            <TouchableOpacity
              style={styles.button}
              onPress={handleStart}
              activeOpacity={0.85}
            >
              <Text style={styles.buttonText}>✨ Explore Designs</Text>
            </TouchableOpacity>

            <Text style={styles.footerNote}>Elegant Designs Updated Daily</Text>
          </Animated.View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4A0D1B',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  bgRing1: {
    position: 'absolute',
    top: -100,
    right: -100,
    width: 300,
    height: 300,
    borderRadius: 150,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.15)',
  },
  bgRing2: {
    position: 'absolute',
    bottom: -150,
    left: -150,
    width: 400,
    height: 400,
    borderRadius: 200,
    borderWidth: 2,
    borderColor: 'rgba(212, 175, 55, 0.08)',
  },
  content: {
    padding: 24,
    justifyContent: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoOuterRing: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: '#D4AF37',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 4,
    marginBottom: 16,
    shadowColor: '#D4AF37',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  logoInnerRing: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: '#5C1222',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.5)',
  },
  logoIcon: {
    fontSize: 40,
    color: '#D4AF37',
  },
  brandTitle: {
    fontSize: 42,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 2,
    textAlign: 'center',
    fontFamily: Platform.OS === 'ios' ? 'Didot' : 'serif',
  },
  brandSubtitle: {
    fontSize: 11,
    color: '#D4AF37',
    fontWeight: '700',
    letterSpacing: 4,
    marginTop: 4,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    paddingHorizontal: 24,
    paddingVertical: 36,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 8,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: '800',
    color: '#2A1115',
    textAlign: 'center',
    marginBottom: 8,
  },
  cardSubText: {
    fontSize: 13,
    color: '#6A5255',
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 28,
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: '#4A0D1B',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FDFBF9',
    borderWidth: 1.5,
    borderColor: '#EAE1DF',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 18,
    fontSize: 16,
    color: '#2A1115',
  },
  inputFocused: {
    borderColor: '#D4AF37',
    backgroundColor: '#FFFFFF',
    shadowColor: '#D4AF37',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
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
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 4,
  },
  buttonText: {
    color: '#D4AF37',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 1,
  },
  footerNote: {
    fontSize: 12,
    color: '#8C777A',
    textAlign: 'center',
    marginTop: 20,
    fontStyle: 'italic',
  },
});

export default WelcomeScreen;
