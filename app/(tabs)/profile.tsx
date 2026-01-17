import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  useColorScheme,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/Colors';

const ACCENT_COLORS = [
  { id: 'indigo', color: '#4F4275' },
  { id: 'purple', color: '#8A4FFF' },
  { id: 'sage', color: '#9CAF88' },
];

export default function ProfileScreen() {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? Colors.dark : Colors.light;
  const isDark = colorScheme === 'dark';

  const [darkMode, setDarkMode] = useState(true);
  const [selectedAccent, setSelectedAccent] = useState('indigo');
  const [textSize, setTextSize] = useState(50);
  const [dailyQuote, setDailyQuote] = useState(true);

  return (
    <SafeAreaView 
      style={[styles.container, { backgroundColor: isDark ? '#262529' : theme.background }]}
      edges={['top']}
    >
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      
      {/* Header */}
      <View style={styles.header}>
        <Pressable 
          style={[styles.backButton, {
            backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)',
          }]}
          onPress={() => router.back()}
        >
          <MaterialCommunityIcons name="arrow-left" size={24} color={theme.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Settings</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Section */}
        <View style={styles.profileSection}>
          <View style={styles.profileImageContainer}>
            <View style={[styles.profileImage, {
              backgroundColor: isDark ? '#4b5563' : '#e5e7eb',
            }]} />
            <View style={[styles.editBadge, { backgroundColor: theme.primary }]}>
              <MaterialCommunityIcons name="pencil" size={16} color="#fff" />
            </View>
          </View>
          <Text style={[styles.profileName, { color: theme.text }]}>Alex D.</Text>
          <Pressable>
            <Text style={[styles.editProfileButton, { color: theme.primary }]}>
              Edit Profile
            </Text>
          </Pressable>
        </View>

        {/* Appearance Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: theme.textSecondary }]}>
            APPEARANCE
          </Text>
          <View style={[styles.card, {
            backgroundColor: isDark ? '#333236' : '#ffffff',
            borderColor: isDark ? 'rgba(255, 255, 255, 0.05)' : '#f3f4f6',
          }]}>
            {/* Dark Mode */}
            <View style={[styles.settingRow, {
              borderBottomColor: isDark ? 'rgba(255, 255, 255, 0.05)' : '#f3f4f6',
            }]}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, {
                  backgroundColor: isDark ? 'rgba(0, 0, 0, 0.5)' : '#f3f4f6',
                }]}>
                  <MaterialCommunityIcons 
                    name="moon-waning-crescent" 
                    size={20} 
                    color={theme.text} 
                  />
                </View>
                <Text style={[styles.settingText, { color: theme.text }]}>
                  Dark Mode
                </Text>
              </View>
              <Switch
                value={darkMode}
                onValueChange={setDarkMode}
                trackColor={{ false: 'rgba(255, 255, 255, 0.1)', true: theme.primary }}
                thumbColor="#ffffff"
              />
            </View>

            {/* Accent Color */}
            <View style={[styles.settingRow, {
              borderBottomColor: isDark ? 'rgba(255, 255, 255, 0.05)' : '#f3f4f6',
            }]}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, {
                  backgroundColor: isDark ? 'rgba(0, 0, 0, 0.5)' : '#f3f4f6',
                }]}>
                  <MaterialCommunityIcons 
                    name="palette" 
                    size={20} 
                    color={theme.text} 
                  />
                </View>
                <Text style={[styles.settingText, { color: theme.text }]}>
                  Accent Color
                </Text>
              </View>
              <View style={styles.colorSelector}>
                {ACCENT_COLORS.map((accent) => (
                  <Pressable
                    key={accent.id}
                    style={[
                      styles.colorOption,
                      { backgroundColor: accent.color },
                      selectedAccent === accent.id && {
                        borderWidth: 2,
                        borderColor: accent.color,
                        transform: [{ scale: 1.1 }],
                      },
                    ]}
                    onPress={() => setSelectedAccent(accent.id)}
                  >
                    {selectedAccent === accent.id && (
                      <View style={styles.colorOptionRing} />
                    )}
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Text Size */}
            <View style={styles.settingRowColumn}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, {
                  backgroundColor: isDark ? 'rgba(0, 0, 0, 0.5)' : '#f3f4f6',
                }]}>
                  <MaterialCommunityIcons 
                    name="format-size" 
                    size={20} 
                    color={theme.text} 
                  />
                </View>
                <Text style={[styles.settingText, { color: theme.text }]}>
                  Text Size
                </Text>
              </View>
              <View style={styles.sliderContainer}>
                <Text style={[styles.sliderLabelSmall, { color: theme.textSecondary }]}>
                  A
                </Text>
                <View style={styles.sliderTrack}>
                  <View style={[styles.sliderProgress, { 
                    width: `${textSize}%`,
                    backgroundColor: theme.primary,
                  }]} />
                  <View style={[styles.sliderThumb, { 
                    left: `${textSize}%`,
                  }]} />
                </View>
                <Text style={[styles.sliderLabelLarge, { color: theme.text }]}>
                  A
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Routine Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: theme.textSecondary }]}>
            ROUTINE
          </Text>
          <View style={[styles.card, {
            backgroundColor: isDark ? '#333236' : '#ffffff',
            borderColor: isDark ? 'rgba(255, 255, 255, 0.05)' : '#f3f4f6',
          }]}>
            {/* Daily Quote */}
            <View style={[styles.settingRow, {
              borderBottomColor: isDark ? 'rgba(255, 255, 255, 0.05)' : '#f3f4f6',
            }]}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, {
                  backgroundColor: isDark ? 'rgba(0, 0, 0, 0.5)' : '#f3f4f6',
                }]}>
                  <MaterialCommunityIcons 
                    name="bell-ring" 
                    size={20} 
                    color={theme.text} 
                  />
                </View>
                <Text style={[styles.settingText, { color: theme.text }]}>
                  Daily Quote
                </Text>
              </View>
              <Switch
                value={dailyQuote}
                onValueChange={setDailyQuote}
                trackColor={{ false: 'rgba(255, 255, 255, 0.1)', true: theme.primary }}
                thumbColor="#ffffff"
              />
            </View>

            {/* Time */}
            <Pressable style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, {
                  backgroundColor: isDark ? 'rgba(0, 0, 0, 0.5)' : '#f3f4f6',
                }]}>
                  <MaterialCommunityIcons 
                    name="clock-outline" 
                    size={20} 
                    color={theme.text} 
                  />
                </View>
                <Text style={[styles.settingText, { color: theme.text }]}>
                  Time
                </Text>
              </View>
              <View style={[styles.timeBadge, {
                backgroundColor: isDark ? 'rgba(76, 62, 116, 0.1)' : 'rgba(76, 62, 116, 0.1)',
              }]}>
                <Text style={[styles.timeText, { color: theme.primary }]}>
                  08:30 AM
                </Text>
              </View>
            </Pressable>
          </View>
          <Text style={[styles.helperText, { color: theme.textSecondary }]}>
            Receive your daily inspiration at a time that suits your morning ritual.
          </Text>
        </View>

        {/* About Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: theme.textSecondary }]}>
            ABOUT
          </Text>
          <View style={[styles.card, {
            backgroundColor: isDark ? '#333236' : '#ffffff',
            borderColor: isDark ? 'rgba(255, 255, 255, 0.05)' : '#f3f4f6',
          }]}>
            {/* Version */}
            <View style={[styles.settingRow, {
              borderBottomColor: isDark ? 'rgba(255, 255, 255, 0.05)' : '#f3f4f6',
            }]}>
              <Text style={[styles.settingText, { color: theme.text }]}>
                Version
              </Text>
              <Text style={[styles.versionText, { color: theme.textSecondary }]}>
                1.0.9
              </Text>
            </View>

            {/* Help & Support */}
            <Pressable style={[styles.settingRow, {
              borderBottomColor: isDark ? 'rgba(255, 255, 255, 0.05)' : '#f3f4f6',
            }]}>
              <Text style={[styles.settingText, { color: theme.text }]}>
                Help & Support
              </Text>
              <MaterialCommunityIcons 
                name="chevron-right" 
                size={20} 
                color={theme.textSecondary} 
              />
            </Pressable>

            {/* Privacy Policy */}
            <Pressable style={styles.settingRow}>
              <Text style={[styles.settingText, { color: theme.text }]}>
                Privacy Policy
              </Text>
              <MaterialCommunityIcons 
                name="chevron-right" 
                size={20} 
                color={theme.textSecondary} 
              />
            </Pressable>
          </View>
        </View>

        {/* Footer Quote */}
        <View style={styles.footerQuote}>
          <MaterialCommunityIcons 
            name="format-quote-open" 
            size={24} 
            color="rgba(255, 255, 255, 0.4)" 
          />
          <Text style={[styles.footerQuoteText, { color: theme.textSecondary }]}>
            "Design is the silent ambassador of your brand."
          </Text>
        </View>

        {/* Bottom spacing */}
        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
    marginRight: 40,
  },
  headerSpacer: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
  },
  profileSection: {
    alignItems: 'center',
    paddingTop: 24,
    paddingBottom: 32,
  },
  profileImageContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  profileImage: {
    width: 112,
    height: 112,
    borderRadius: 56,
  },
  editBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: '#262529',
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  editProfileButton: {
    fontSize: 14,
    fontWeight: '600',
  },
  section: {
    marginBottom: 32,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1.2,
    marginBottom: 8,
    paddingLeft: 12,
  },
  card: {
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
  },
  settingRowColumn: {
    padding: 16,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingText: {
    fontSize: 16,
    fontWeight: '500',
  },
  colorSelector: {
    flexDirection: 'row',
    gap: 8,
  },
  colorOption: {
    width: 28,
    height: 28,
    borderRadius: 14,
    position: 'relative',
  },
  colorOptionRing: {
    position: 'absolute',
    inset: -4,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  sliderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginTop: 12,
    paddingHorizontal: 8,
  },
  sliderTrack: {
    flex: 1,
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 2,
    position: 'relative',
  },
  sliderProgress: {
    height: '100%',
    borderRadius: 2,
  },
  sliderThumb: {
    position: 'absolute',
    top: -8,
    marginLeft: -10,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 3,
  },
  sliderLabelSmall: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  sliderLabelLarge: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  timeBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 6,
  },
  timeText: {
    fontSize: 14,
    fontWeight: '600',
  },
  helperText: {
    fontSize: 12,
    marginTop: 8,
    paddingLeft: 12,
    lineHeight: 18,
  },
  versionText: {
    fontSize: 14,
  },
  footerQuote: {
    alignItems: 'center',
    paddingTop: 32,
    paddingBottom: 16,
    opacity: 0.4,
  },
  footerQuoteText: {
    fontSize: 12,
    fontStyle: 'italic',
    marginTop: 8,
    textAlign: 'center',
  },
});
