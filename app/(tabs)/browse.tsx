import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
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

const CATEGORIES = [
  { id: 1, name: 'Motivation', icon: 'lightning-bolt', iconBg: 'lightning-bolt-outline' },
  { id: 2, name: 'Love', icon: 'heart', iconBg: 'heart-outline' },
  { id: 3, name: 'Wisdom', icon: 'lightbulb', iconBg: 'lightbulb-outline' },
  { id: 4, name: 'Success', icon: 'star', iconBg: 'star-outline' },
  { id: 5, name: 'Humor', icon: 'emoticon-happy', iconBg: 'emoticon-happy-outline' },
];

const QUOTES = [
  {
    id: 1,
    text: 'The only true wisdom is in knowing you know nothing.',
    author: 'Socrates',
    likes: 1200,
    shares: 230,
    saved: false,
    topColor: 'rgba(76, 62, 116, 0.2)',
  },
  {
    id: 2,
    text: 'Knowing yourself is the beginning of all wisdom.',
    author: 'Aristotle',
    authorInitial: 'A',
    likes: 845,
    shares: 112,
    saved: false,
    topColor: 'rgba(59, 130, 246, 0.2)',
  },
  {
    id: 3,
    text: 'Turn your wounds into wisdom.',
    author: 'Oprah Winfrey',
    likes: 2400,
    shares: 560,
    saved: true,
    topColor: 'rgba(168, 85, 247, 0.2)',
  },
];

export default function BrowseScreen() {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? Colors.dark : Colors.light;
  const isDark = colorScheme === 'dark';
  
  const [selectedCategory, setSelectedCategory] = useState('Wisdom');

  return (
    <SafeAreaView 
      style={[styles.container, { backgroundColor: theme.background }]}
      edges={['top']}
    >
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      
      {/* Header */}
      <View style={[styles.header, {
        backgroundColor: isDark ? 'rgba(36, 35, 41, 0.8)' : 'rgba(247, 247, 247, 0.8)',
      }]}>
        <View style={styles.headerSpacer} />
        <Text style={[styles.headerTitle, { color: theme.text }]}>Browse</Text>
        <Pressable 
          style={styles.searchButton}
          onPress={() => router.push('/search')}
        >
          <MaterialCommunityIcons name="magnify" size={24} color={theme.text} />
        </Pressable>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Categories Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: theme.textSecondary }]}>
            CATEGORIES
          </Text>
          <View style={styles.categoryGrid}>
            {CATEGORIES.map((category) => {
              const isSelected = category.name === selectedCategory;
              return (
                <Pressable
                  key={category.id}
                  style={[
                    styles.categoryCard,
                    {
                      backgroundColor: isDark ? '#2d2c33' : '#ffffff',
                      borderColor: isSelected 
                        ? theme.primary 
                        : isDark ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
                      borderWidth: isSelected ? 2 : 1,
                    },
                    isSelected && styles.categoryCardActive,
                  ]}
                  onPress={() => setSelectedCategory(category.name)}
                >
                  {/* Background Icon */}
                  <View style={styles.categoryIconBg}>
                    <MaterialCommunityIcons
                      name={category.iconBg as any}
                      size={80}
                      color={isSelected 
                        ? (isDark ? 'rgba(165, 148, 212, 0.2)' : 'rgba(76, 62, 116, 0.2)') 
                        : (isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)')
                      }
                    />
                  </View>
                  
                  {/* Icon */}
                  <View style={[
                    styles.categoryIconContainer,
                    {
                      backgroundColor: isSelected
                        ? (isDark ? 'rgba(76, 62, 116, 0.3)' : 'rgba(76, 62, 116, 0.1)')
                        : (isDark ? 'rgba(255, 255, 255, 0.1)' : '#f3f4f6'),
                    },
                  ]}>
                    <MaterialCommunityIcons
                      name={category.icon as any}
                      size={20}
                      color={isSelected ? theme.primary : (isDark ? '#e5e7eb' : '#374151')}
                    />
                  </View>
                  
                  {/* Label */}
                  <Text style={[
                    styles.categoryLabel,
                    {
                      color: isSelected ? theme.primary : theme.text,
                      fontWeight: isSelected ? '700' : '600',
                    },
                  ]}>
                    {category.name}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Divider */}
        <View style={[styles.divider, {
          backgroundColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
        }]} />

        {/* Results Header */}
        <View style={styles.resultsHeader}>
          <Text style={[styles.resultsText, { color: theme.textSecondary }]}>
            {QUOTES.length} results for{' '}
            <Text style={[styles.resultsCategory, { color: theme.primary }]}>
              {selectedCategory}
            </Text>
          </Text>
          <Pressable>
            <MaterialCommunityIcons name="tune" size={20} color="#9ca3af" />
          </Pressable>
        </View>

        {/* Quote Cards */}
        {QUOTES.map((quote) => (
          <Pressable
            key={quote.id}
            style={[styles.quoteCard, {
              backgroundColor: isDark ? '#2d2c33' : '#ffffff',
              borderColor: isDark ? 'rgba(255, 255, 255, 0.05)' : '#f3f4f6',
            }]}
            onPress={() => router.push('/quote-detail')}
          >
            {/* Top colored stripe */}
            <View style={[styles.cardTopStripe, { backgroundColor: quote.topColor }]} />
            
            {/* Quote Content */}
            <View style={styles.cardContent}>
              <MaterialCommunityIcons
                name="format-quote-open"
                size={36}
                color={isDark ? '#4b5563' : '#e5e7eb'}
              />
              <Text style={[styles.quoteText, { color: theme.text }]}>
                {quote.text}
              </Text>
            </View>

            {/* Author */}
            <View style={styles.authorSection}>
              <View style={styles.authorInfo}>
                {quote.authorInitial ? (
                  <View style={[styles.authorInitial, {
                    backgroundColor: isDark ? 'rgba(59, 130, 246, 0.3)' : '#dbeafe',
                  }]}>
                    <Text style={[styles.authorInitialText, {
                      color: isDark ? '#93c5fd' : '#2563eb',
                    }]}>
                      {quote.authorInitial}
                    </Text>
                  </View>
                ) : (
                  <View style={[styles.authorAvatar, {
                    backgroundColor: isDark ? '#4b5563' : '#e5e7eb',
                  }]} />
                )}
                <Text style={[styles.authorName, { color: theme.primary }]}>
                  — {quote.author.toUpperCase()}
                </Text>
              </View>
            </View>

            {/* Separator */}
            <View style={[styles.cardSeparator, {
              backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : '#f3f4f6',
            }]} />

            {/* Reactions Bar */}
            <View style={styles.reactionsBar}>
              <View style={styles.reactionButtons}>
                <Pressable style={styles.reactionButton}>
                  <MaterialCommunityIcons
                    name="heart-outline"
                    size={20}
                    color="#9ca3af"
                  />
                  <Text style={styles.reactionCount}>{quote.likes >= 1000 ? `${(quote.likes / 1000).toFixed(1)}k` : quote.likes}</Text>
                </Pressable>
                <Pressable style={styles.reactionButton}>
                  <MaterialCommunityIcons
                    name="share-variant-outline"
                    size={20}
                    color="#9ca3af"
                  />
                  <Text style={styles.reactionCount}>{quote.shares}</Text>
                </Pressable>
              </View>
              <Pressable>
                <MaterialCommunityIcons
                  name={quote.saved ? 'bookmark' : 'bookmark-outline'}
                  size={20}
                  color={quote.saved ? theme.primary : '#9ca3af'}
                />
              </Pressable>
            </View>
          </Pressable>
        ))}

        {/* End of feed */}
        <View style={styles.endOfFeed}>
          <MaterialCommunityIcons
            name="check-circle"
            size={36}
            color="#9ca3af"
          />
          <Text style={[styles.endOfFeedText, { color: theme.textSecondary }]}>
            You're all caught up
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
    height: 64,
    paddingHorizontal: 16,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerSpacer: {
    width: 48,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
  },
  searchButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  section: {
    marginBottom: 16,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1,
    marginBottom: 12,
    paddingLeft: 4,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  categoryCard: {
    width: '48%',
    height: 96,
    borderRadius: 16,
    padding: 16,
    position: 'relative',
    overflow: 'hidden',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  categoryCardActive: {
    shadowColor: '#4c3e74',
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 4,
  },
  categoryIconBg: {
    position: 'absolute',
    right: -10,
    top: -10,
    transform: [{ rotate: '12deg' }],
  },
  categoryIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  categoryLabel: {
    fontSize: 14,
    zIndex: 1,
  },
  divider: {
    height: 1,
    marginVertical: 16,
  },
  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    paddingHorizontal: 4,
  },
  resultsText: {
    fontSize: 14,
    fontWeight: '500',
  },
  resultsCategory: {
    fontWeight: '700',
  },
  quoteCard: {
    borderRadius: 16,
    marginBottom: 24,
    overflow: 'hidden',
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 12,
    elevation: 2,
  },
  cardTopStripe: {
    height: 8,
  },
  cardContent: {
    padding: 24,
    paddingBottom: 8,
  },
  quoteText: {
    fontSize: 24,
    lineHeight: 34,
    fontWeight: '500',
    marginTop: 8,
    letterSpacing: -0.3,
  },
  authorSection: {
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  authorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  authorAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  authorInitial: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  authorInitialText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  authorName: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 1,
  },
  cardSeparator: {
    height: 1,
    marginHorizontal: 24,
  },
  reactionsBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  reactionButtons: {
    flexDirection: 'row',
    gap: 16,
  },
  reactionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  reactionCount: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#9ca3af',
    marginTop: 2,
  },
  endOfFeed: {
    alignItems: 'center',
    paddingVertical: 32,
    opacity: 0.4,
  },
  endOfFeedText: {
    fontSize: 14,
    marginTop: 8,
  },
});
