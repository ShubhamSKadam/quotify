import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Link, router } from 'expo-router';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useColorScheme,
  View,
} from 'react-native';
import { Colors } from '../constants/Colors';

export default function LoginScreen() {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? Colors.dark : Colors.light;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // TODO: Implement authentication with Supabase
    router.push('/(tabs)');
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={[styles.container, { backgroundColor: theme.background }]}
    >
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

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Logo & Title */}
        <View style={styles.logoSection}>
          <View style={styles.logoContainer}>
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
              <MaterialCommunityIcons
                name="lock-open-variant-outline"
                size={48}
                color={theme.primary}
              />
            </View>
          </View>
          <Text style={[styles.title, { color: theme.text }]}>QuoteVault</Text>
        </View>

        {/* Login Form */}
        <View style={styles.formContainer}>
          <View style={styles.inputGroup}>
            {/* Email Input */}
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor:
                    colorScheme === 'dark' ? '#2e2d36' : '#ffffff',
                  borderColor:
                    colorScheme === 'dark' ? '#4a4951' : '#e5e7eb',
                  color: theme.text,
                },
              ]}
              placeholder="Email address"
              placeholderTextColor={theme.textSecondary}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
            />

            {/* Password Input */}
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor:
                    colorScheme === 'dark' ? '#2e2d36' : '#ffffff',
                  borderColor:
                    colorScheme === 'dark' ? '#4a4951' : '#e5e7eb',
                  color: theme.text,
                },
              ]}
              placeholder="Password"
              placeholderTextColor={theme.textSecondary}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCapitalize="none"
              autoComplete="password"
            />
          </View>

          {/* Forgot Password Link */}
          <View style={styles.forgotPasswordContainer}>
            <Link href="/forgot-password" asChild>
              <Pressable>
                <Text
                  style={[styles.forgotPasswordText, { color: '#8a7aa8' }]}
                >
                  Forgot Password?
                </Text>
              </Pressable>
            </Link>
          </View>

          {/* Login Button */}
          <Pressable
            style={({ pressed }) => [
              styles.loginButton,
              { backgroundColor: theme.primary },
              pressed && styles.buttonPressed,
            ]}
            onPress={handleLogin}
          >
            <Text style={styles.loginButtonText}>Log In</Text>
          </Pressable>
        </View>

        {/* Bottom Links */}
        <View style={styles.bottomSection}>
          {/* Divider - Removed for now as requested */}
          
          {/* Sign Up Link */}
          <View style={styles.signupContainer}>
            <Text style={[styles.signupText, { color: theme.textSecondary }]}>
              Don't have an account?{' '}
              <Link href="/signup" style={[styles.signupLink, { color: theme.primary }]}>
                Sign Up
              </Link>
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradientOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '50%',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 24,
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: 32,
  },
  logoContainer: {
    marginBottom: 16,
  },
  logoRing: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 1,
    borderColor: 'rgba(76, 62, 116, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  logoGlow: {
    position: 'absolute',
    width: 72,
    height: 72,
    borderRadius: 36,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    letterSpacing: -0.5,
  },
  formContainer: {
    width: '100%',
    gap: 20,
  },
  inputGroup: {
    gap: 16,
  },
  input: {
    width: '100%',
    height: 56,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderRadius: 12,
    fontSize: 16,
  },
  forgotPasswordContainer: {
    alignItems: 'flex-end',
  },
  forgotPasswordText: {
    fontSize: 14,
    fontWeight: '500',
  },
  loginButton: {
    width: '100%',
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    shadowColor: '#4c3e74',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonPressed: {
    transform: [{ scale: 0.98 }],
  },
  loginButtonText: {
    color: '#faf9fb',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  bottomSection: {
    marginTop: 40,
    alignItems: 'center',
  },
  signupContainer: {
    marginTop: 32,
  },
  signupText: {
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
  signupLink: {
    fontWeight: 'bold',
  },
});
