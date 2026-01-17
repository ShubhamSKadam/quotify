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

export default function SignupScreen() {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? Colors.dark : Colors.light;

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const handleSignup = () => {
    // TODO: Add validation and Supabase integration later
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
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.text }]}>
            Join the{'\n'}sanctuary
          </Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            Begin your journey of collection and discovery.
          </Text>
        </View>

        {/* Signup Form */}
        <View style={styles.formContainer}>
          {/* Full Name Input */}
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor:
                  colorScheme === 'dark' ? 'rgba(255, 255, 255, 0.05)' : '#ffffff',
                color: theme.text,
              },
            ]}
            placeholder="Full Name"
            placeholderTextColor="#9ca3af"
            value={fullName}
            onChangeText={setFullName}
            autoCapitalize="words"
            autoComplete="name"
          />

          {/* Email Input */}
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor:
                  colorScheme === 'dark' ? 'rgba(255, 255, 255, 0.05)' : '#ffffff',
                color: theme.text,
              },
            ]}
            placeholder="Email Address"
            placeholderTextColor="#9ca3af"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
          />

          {/* Password Input with Toggle */}
          <View style={styles.passwordContainer}>
            <TextInput
              style={[
                styles.input,
                styles.passwordInput,
                {
                  backgroundColor:
                    colorScheme === 'dark' ? 'rgba(255, 255, 255, 0.05)' : '#ffffff',
                  color: theme.text,
                },
              ]}
              placeholder="Password"
              placeholderTextColor="#9ca3af"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoComplete="password"
            />
            <Pressable
              style={styles.passwordToggle}
              onPress={() => setShowPassword(!showPassword)}
            >
              <MaterialCommunityIcons
                name={showPassword ? 'eye' : 'eye-off'}
                size={20}
                color="#9ca3af"
              />
            </Pressable>
          </View>

          {/* Terms Checkbox */}
          <Pressable
            style={styles.checkboxContainer}
            onPress={() => setAgreedToTerms(!agreedToTerms)}
          >
            <View
              style={[
                styles.checkbox,
                agreedToTerms && {
                  backgroundColor: theme.primary,
                  borderColor: theme.primary,
                },
              ]}
            >
              {agreedToTerms && (
                <MaterialCommunityIcons name="check" size={16} color="#ffffff" />
              )}
            </View>
            <Text style={[styles.checkboxLabel, { color: theme.textSecondary }]}>
              I agree to the{' '}
              <Text style={[styles.link, { color: '#6a5b96' }]}>
                Terms of Service
              </Text>{' '}
              and Privacy Policy.
            </Text>
          </Pressable>
        </View>

        <View style={styles.spacer} />

        {/* Bottom Action Area */}
        <View style={styles.actionContainer}>
          {/* Create Account Button */}
          <Pressable
            style={({ pressed }) => [
              styles.primaryButton,
              { backgroundColor: theme.primary },
              pressed && styles.buttonPressed,
            ]}
            onPress={handleSignup}
          >
            <Text style={styles.primaryButtonText}>Create Account</Text>
          </Pressable>

          {/* Login Link */}
          <View style={styles.loginLinkContainer}>
            <Text style={[styles.loginText, { color: theme.textSecondary }]}>
              Already have an account?{' '}
              <Link href="/login" style={[styles.loginLink, { color: theme.primary }]}>
                Log In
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
    height: '66%',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 32,
    paddingTop: 48,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 40,
  },
  title: {
    fontSize: 40,
    fontWeight: 'bold',
    letterSpacing: -0.5,
    lineHeight: 44,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
  },
  formContainer: {
    gap: 20,
  },
  input: {
    width: '100%',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 12,
    fontSize: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  passwordContainer: {
    position: 'relative',
  },
  passwordInput: {
    paddingRight: 50,
  },
  passwordToggle: {
    position: 'absolute',
    right: 20,
    top: '50%',
    transform: [{ translateY: -10 }],
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginTop: 8,
    paddingHorizontal: 4,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#d1d5db',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  checkboxLabel: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
  link: {
    fontWeight: '600',
  },
  spacer: {
    flex: 1,
    minHeight: 20,
  },
  actionContainer: {
    gap: 24,
    paddingTop: 32,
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
