import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Link, router } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import {
    Animated,
    Pressable,
    StyleSheet,
    Text,
    useColorScheme,
    View,
} from 'react-native';
import { Colors } from '../constants/Colors';

export default function WelcomeScreen() {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? Colors.dark : Colors.light;

  // Animation values
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const buttonOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Staggered fade-in animation
    Animated.sequence([
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(titleOpacity, {
        toValue: 1,
        duration: 800,
        delay: 100,
        useNativeDriver: true,
      }),
      Animated.timing(buttonOpacity, {
        toValue: 1,
        duration: 800,
        delay: 200,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Background gradient overlay */}
      <View
        style={[
          styles.gradientOverlay,
          {
            backgroundColor:
              colorScheme === 'dark'
                ? 'rgba(76, 62, 116, 0.1)'
                : 'rgba(76, 62, 116, 0.05)',
          },
        ]}
      />

      {/* Main Content */}
      <View style={styles.contentContainer}>
        {/* Logo Container */}
        <Animated.View style={[styles.logoContainer, { opacity: logoOpacity }]}>
          <View style={styles.logoRing}>
            <View
              style={[
                styles.logoGlow,
                {
                  backgroundColor:
                    colorScheme === 'dark'
                      ? 'rgba(76, 62, 116, 0.3)'
                      : 'rgba(76, 62, 116, 0.1)',
                },
              ]}
            />
            <View style={styles.iconContainer}>
              <MaterialCommunityIcons
                name="lock-open-variant-outline"
                size={64}
                color={theme.primary}
              />
            </View>
          </View>
        </Animated.View>

        {/* Typography */}
        <Animated.View style={[styles.textContainer, { opacity: titleOpacity }]}>
          <Text style={[styles.title, { color: theme.text }]}>QuoteVault</Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            Your sanctuary for{'\n'}inspiration.
          </Text>
        </Animated.View>
      </View>

      {/* Bottom Action Area */}
      <Animated.View style={[styles.actionContainer, { opacity: buttonOpacity }]}>
        {/* Primary Button */}
        <Pressable
          style={({ pressed }) => [
            styles.primaryButton,
            { backgroundColor: theme.primary },
            pressed && styles.buttonPressed,
          ]}
          onPress={() => router.push('/signup')}
        >
          <Text style={styles.primaryButtonText}>Get Started</Text>
        </Pressable>

        {/* Secondary Link */}
        <View style={styles.loginLinkContainer}>
          <Text style={[styles.loginText, { color: theme.textSecondary }]}>
            Already have an account?{' '}
            <Link href="/login" style={[styles.loginLink, { color: theme.primary }]}>
              Log In
            </Link>
          </Text>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
  },
  gradientOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '50%',
  },
  contentContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingTop: 80,
    paddingBottom: 40,
  },
  logoContainer: {
    marginBottom: 40,
  },
  logoRing: {
    width: 128,
    height: 128,
    borderRadius: 64,
    borderWidth: 1,
    borderColor: 'rgba(76, 62, 116, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  logoGlow: {
    position: 'absolute',
    width: 96,
    height: 96,
    borderRadius: 48,
  },
  iconContainer: {
    width: 64,
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textContainer: {
    alignItems: 'center',
    gap: 16,
  },
  title: {
    fontSize: 42,
    fontWeight: 'bold',
    letterSpacing: -0.5,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    fontStyle: 'italic',
    textAlign: 'center',
    lineHeight: 26,
    maxWidth: 260,
  },
  actionContainer: {
    width: '100%',
    maxWidth: 448,
    paddingHorizontal: 24,
    paddingBottom: 48,
    gap: 20,
    alignSelf: 'center',
  },
  primaryButton: {
    width: '100%',
    height: 56,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#4c3e74',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonPressed: {
    transform: [{ scale: 0.98 }],
  },
  primaryButtonText: {
    color: '#faf9fb',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 0.3,
  },
  loginLinkContainer: {
    alignItems: 'center',
  },
  loginText: {
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
  loginLink: {
    fontWeight: 'bold',
  },
});
