import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/Colors';

const QUOTES_DATA = [
  {
    id: 1,
    text: 'Do not go where the path may lead, go instead where there is no path and leave a trail.',
    author: 'Ralph Waldo Emerson',
    category: 'Inspiration',
    categoryColor: 'green',
    avatarGradient: ['#fed7aa', '#fca5a5'],
  },
  {
    id: 2,
    text: 'In the middle of every difficulty lies opportunity.',
    author: 'Albert Einstein',
    category: 'Resilience',
    categoryColor: 'blue',
    avatarGradient: ['#bfdbfe', '#a5f3fc'],
  },
  {
    id: 3,
    text: "Life is what happens when you're busy making other plans.",
    author: 'John Lennon',
    category: 'Life',
    categoryColor: 'purple',
    avatarGradient: ['#fef3c7', '#fcd34d'],
  },
  {
    id: 4,
    text: 'Simplicity is the ultimate sophistication.',
    author: 'Leonardo da Vinci',
    category: 'Art',
    categoryColor: 'rose',
    avatarGradient: ['#e5e7eb', '#9ca3af'],
  },
];

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? Colors.dark : Colors.light;
  const isDark = colorScheme === 'dark';

  const getCategoryStyles = (color: string) => {
    const styles: any = {
      green: {
        bg: isDark ? 'rgba(34, 197, 94, 0.2)' : '#f0fdf4',
        text: isDark ? '#86efac' : '#15803d',
      },
      blue: {
        bg: isDark ? 'rgba(59, 130, 246, 0.2)' : '#eff6ff',
        text: isDark ? '#93c5fd' : '#1e40af',
      },
      purple: {
        bg: isDark ? 'rgba(168, 85, 247, 0.2)' : '#faf5ff',
        text: isDark ? '#c084fc' : '#7e22ce',
      },
      rose: {
        bg: isDark ? 'rgba(244, 63, 94, 0.2)' : '#fff1f2',
        text: isDark ? '#fda4af' : '#be123c',
      },
    };
    return styles[color] || styles.green;
  };

  return (
    <SafeAreaView 
      style={[styles.container, { backgroundColor: theme.background }]}
      edges={['top']}
    >
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      
      {/* Header */}
      <View style={[styles.header, { 
        backgroundColor: isDark ? 'rgba(36, 35, 41, 0.8)' : 'rgba(247, 247, 247, 0.8)',
        borderBottomColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.1)',
      }]}>
        <View style={styles.headerLeft}>
          <View style={[styles.logo, { backgroundColor: theme.primary }]}>
            <Text style={styles.logoText}>Q</Text>
          </View>
          <Text style={[styles.headerTitle, { color: theme.text }]}>QuoteVault</Text>
        </View>
        <View style={styles.headerRight}>
          <Text style={[styles.dateText, { color: theme.textSecondary }]}>OCT 24</Text>
          <Pressable style={styles.notificationButton}>
            <MaterialCommunityIcons 
              name="bell-outline" 
              size={20} 
              color={theme.text} 
            />
          </Pressable>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Quote of the Day */}
        <View style={[styles.qotdContainer, {
          backgroundColor: isDark ? '#3a3547' : '#f3f1f9',
        }]}>
          {/* Decorative elements */}
          <View style={[styles.decorativeBg, {
            backgroundColor: isDark ? 'rgba(165, 148, 212, 0.1)' : 'rgba(76, 62, 116, 0.05)',
          }]} />
          <Text style={[styles.quoteMark, { 
            color: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(76, 62, 116, 0.05)' 
          }]}>"</Text>

          <View style={styles.qotdContent}>
            <View style={styles.qotdHeader}>
              <View style={[styles.badge, {
                backgroundColor: isDark ? 'rgba(0, 0, 0, 0.2)' : 'rgba(255, 255, 255, 0.6)',
                borderColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.4)',
              }]}>
                <MaterialCommunityIcons 
                  name="certificate" 
                  size={14} 
                  color={theme.primary} 
                />
                <Text style={[styles.badgeText, { color: theme.primary }]}>
                  QUOTE OF THE DAY
                </Text>
              </View>
              <Pressable>
                <MaterialCommunityIcons 
                  name="share-variant-outline" 
                  size={24} 
                  color={isDark ? 'rgba(255, 255, 255, 0.4)' : 'rgba(76, 62, 116, 0.6)'} 
                />
              </Pressable>
            </View>

            <Text style={[styles.qotdText, { color: theme.text }]}>
              "The only true wisdom is in knowing you know nothing."
            </Text>

            <View style={[styles.qotdFooter, {
              borderTopColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(76, 62, 116, 0.1)',
            }]}>
              <View>
                <Text style={[styles.authorName, { color: theme.text }]}>Socrates</Text>
                <Text style={[styles.authorTitle, { color: theme.textSecondary }]}>
                  Greek Philosopher
                </Text>
              </View>
              <Pressable style={[styles.saveButton, { backgroundColor: theme.primary }]}>
                <MaterialCommunityIcons name="bookmark" size={20} color="#fff" />
              </Pressable>
            </View>
          </View>
        </View>

        {/* Feed Header */}
        <View style={styles.feedHeader}>
          <Text style={[styles.feedTitle, { color: theme.text }]}>Latest Wisdom</Text>
          <View style={styles.filterButtons}>
            <Pressable style={[styles.filterBtn, styles.filterBtnActive, {
              backgroundColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(76, 62, 116, 0.1)',
            }]}>
              <Text style={[styles.filterBtnText, { color: theme.primary }]}>Trending</Text>
            </Pressable>
            <Pressable style={styles.filterBtn}>
              <Text style={[styles.filterBtnText, { color: theme.textSecondary }]}>Newest</Text>
            </Pressable>
          </View>
        </View>

        {/* Quote Cards */}
        {QUOTES_DATA.map((quote) => {
          const categoryStyle = getCategoryStyles(quote.categoryColor);
          return (
            <Pressable
              key={quote.id}
              style={[styles.card, {
                backgroundColor: isDark ? '#2d2c33' : '#ffffff',
                borderColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
              }]}
              onPress={() => router.push('/quote-detail')}
            >
              <View style={styles.cardHeader}>
                <View style={[styles.categoryTag, {
                  backgroundColor: categoryStyle.bg,
                }]}>
                  <Text style={[styles.categoryText, { color: categoryStyle.text }]}>
                    {quote.category.toUpperCase()}
                  </Text>
                </View>
                <Pressable>
                  <MaterialCommunityIcons 
                    name="dots-horizontal" 
                    size={20} 
                    color={isDark ? '#9ca3af' : '#6b7280'} 
                  />
                </Pressable>
              </View>

              <Text style={[styles.quoteText, { color: theme.text }]}>
                {quote.text}
              </Text>

              <View style={styles.cardFooter}>
                <View style={styles.authorInfo}>
                  <Text style={[styles.dash, { color: theme.textSecondary }]}>—</Text>
                  <Text style={[styles.authorNameSmall, { color: theme.text }]}>
                    {quote.author}
                  </Text>
                </View>
                <Pressable style={styles.heartButton}>
                  <MaterialCommunityIcons 
                    name="heart-outline" 
                    size={22} 
                    color={theme.textSecondary} 
                  />
                </Pressable>
              </View>
            </Pressable>
          );
        })}

        {/* Bottom spacing for tab bar */}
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
    height: 64,
    paddingHorizontal: 24,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logo: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: -0.3,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  dateText: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1,
  },
  notificationButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    gap: 24,
  },
  qotdContainer: {
    borderRadius: 16,
    padding: 24,
    position: 'relative',
    overflow: 'hidden',
  },
  decorativeBg: {
    position: 'absolute',
    top: -48,
    right: -48,
    width: 192,
    height: 192,
    borderRadius: 96,
  },
  quoteMark: {
    position: 'absolute',
    top: 16,
    right: 24,
    fontSize: 120,
    lineHeight: 120,
    fontStyle: 'italic',
  },
  qotdContent: {
    gap: 16,
  },
  qotdHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 1,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1.2,
  },
  qotdText: {
    fontSize: 24,
    lineHeight: 32,
    fontStyle: 'italic',
    fontWeight: '500',
    marginTop: 8,
  },
  qotdFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    marginTop: 8,
    borderTopWidth: 1,
  },
  authorName: {
    fontSize: 14,
    fontWeight: '700',
  },
  authorTitle: {
    fontSize: 12,
    marginTop: 2,
  },
  saveButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  feedHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  feedTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  filterButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  filterBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  filterBtnActive: {},
  filterBtnText: {
    fontSize: 12,
    fontWeight: '600',
  },
  card: {
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  categoryTag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  categoryText: {
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  quoteText: {
    fontSize: 18,
    lineHeight: 28,
    marginBottom: 24,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  authorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dash: {
    fontSize: 18,
    fontWeight: '600',
  },
  authorNameSmall: {
    fontSize: 14,
    fontWeight: '600',
  },
  heartButton: {
    padding: 4,
  },
});
