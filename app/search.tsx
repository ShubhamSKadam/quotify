import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  useColorScheme,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';

const FILTERS = ['All', 'Author', 'Category', 'Mood', 'Book'];

const SEARCH_RESULTS = [
  {
    id: 1,
    text: 'The only way to do great work is to love what you do.',
    author: 'Steve Jobs',
    category: 'Work & Passion',
    highlight: 'great work',
    liked: false,
  },
  {
    id: 2,
    text: 'In the middle of every difficulty lies opportunity.',
    author: 'Albert Einstein',
    category: 'Resilience',
    highlight: 'opportunity',
    liked: true,
  },
  {
    id: 3,
    text: 'Simplicity is the ultimate sophistication.',
    author: 'Leonardo da Vinci',
    category: 'Art & Philosophy',
    highlight: 'sophistication',
    liked: false,
  },
];

export default function SearchScreen() {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? Colors.dark : Colors.light;
  const isDark = colorScheme === 'dark';
  
  const [searchQuery, setSearchQuery] = useState('Wisdom');
  const [selectedFilter, setSelectedFilter] = useState('All');

  const handleClose = () => {
    router.back();
  };

  return (
    <SafeAreaView 
      style={[styles.container, { backgroundColor: theme.background }]}
      edges={['top']}
    >
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      
      {/* Search Header */}
      <View style={[styles.searchHeader, {
        backgroundColor: isDark ? 'rgba(36, 35, 41, 0.9)' : 'rgba(247, 247, 247, 0.9)',
        borderBottomColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
      }]}>
        {/* Search Input Row */}
        <View style={styles.searchInputRow}>
          <View style={[styles.searchInputContainer, {
            backgroundColor: isDark ? '#2d2c33' : '#ffffff',
          }]}>
            <MaterialCommunityIcons 
              name="magnify" 
              size={22} 
              color={theme.primary} 
              style={styles.searchIcon}
            />
            <TextInput
              style={[styles.searchInput, { color: theme.text }]}
              placeholder="Search by author, theme, or keyword..."
              placeholderTextColor={isDark ? '#9ca3af' : '#6c6581'}
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoFocus
            />
            {searchQuery.length > 0 && (
              <Pressable 
                style={[styles.clearButton, {
                  backgroundColor: isDark ? 'rgba(255, 255, 255, 0.1)' : '#f3f4f6',
                }]}
                onPress={() => setSearchQuery('')}
              >
                <MaterialCommunityIcons name="close" size={16} color="#9ca3af" />
              </Pressable>
            )}
          </View>
          <Pressable onPress={handleClose}>
            <Text style={[styles.cancelButton, { color: theme.textSecondary }]}>
              Cancel
            </Text>
          </Pressable>
        </View>

        {/* Filter Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
          contentContainerStyle={styles.filterContainer}
        >
          {FILTERS.map((filter) => {
            const isActive = filter === selectedFilter;
            return (
              <Pressable
                key={filter}
                style={[
                  styles.filterChip,
                  {
                    backgroundColor: isActive 
                      ? (isDark ? 'rgba(76, 62, 116, 0.2)' : 'rgba(76, 62, 116, 0.08)')
                      : 'transparent',
                    borderColor: isActive
                      ? 'rgba(76, 62, 116, 0.1)'
                      : (isDark ? 'rgba(255, 255, 255, 0.1)' : '#e5e7eb'),
                  },
                ]}
                onPress={() => setSelectedFilter(filter)}
              >
                <Text style={[
                  styles.filterChipText,
                  {
                    color: isActive ? theme.primary : theme.textSecondary,
                    fontWeight: isActive ? '600' : '500',
                  },
                ]}>
                  {filter}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {/* Results */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Results Header */}
        <View style={styles.resultsHeader}>
          <Text style={[styles.resultsLabel, { color: theme.textSecondary }]}>
            TOP RESULTS
          </Text>
          <View style={[styles.resultsBadge, {
            backgroundColor: isDark ? 'rgba(76, 62, 116, 0.2)' : 'rgba(76, 62, 116, 0.1)',
          }]}>
            <Text style={[styles.resultsBadgeText, { color: theme.primary }]}>
              {SEARCH_RESULTS.length} found
            </Text>
          </View>
        </View>

        {/* Quote Cards */}
        {SEARCH_RESULTS.map((result) => (
          <Pressable
            key={result.id}
            style={[styles.quoteCard, {
              backgroundColor: isDark ? '#2d2c33' : '#ffffff',
              borderColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
            }]}
            onPress={() => router.push('/quote-detail')}
          >
            {/* Quote Text with Highlight */}
            <View style={styles.quoteContent}>
              <Text style={[styles.quoteMarkLarge, { 
                color: isDark ? 'rgba(76, 62, 116, 0.1)' : 'rgba(76, 62, 116, 0.1)' 
              }]}>
                "
              </Text>
              <Text style={[styles.quoteText, { color: theme.text }]}>
                {result.text.split(result.highlight).map((part, index, array) => (
                  <React.Fragment key={index}>
                    {part}
                    {index < array.length - 1 && (
                      <Text style={[styles.highlightedText, {
                        backgroundColor: isDark ? 'rgba(76, 62, 116, 0.2)' : 'rgba(76, 62, 116, 0.1)',
                        color: theme.primary,
                      }]}>
                        {result.highlight}
                      </Text>
                    )}
                  </React.Fragment>
                ))}
              </Text>
            </View>

            {/* Author and Actions */}
            <View style={[styles.cardFooter, {
              borderTopColor: isDark ? 'rgba(255, 255, 255, 0.05)' : '#f9fafb',
            }]}>
              <View style={styles.authorInfo}>
                <Text style={[styles.authorName, { color: theme.primary }]}>
                  {result.author.toUpperCase()}
                </Text>
                <Text style={[styles.categoryText, { color: theme.textSecondary }]}>
                  {result.category}
                </Text>
              </View>
              <View style={styles.actionButtons}>
                <Pressable style={styles.actionButton}>
                  <MaterialCommunityIcons 
                    name="share-variant-outline" 
                    size={20} 
                    color="#9ca3af" 
                  />
                </Pressable>
                <Pressable style={styles.actionButton}>
                  <MaterialCommunityIcons 
                    name={result.liked ? 'heart' : 'heart-outline'}
                    size={20} 
                    color={result.liked ? '#ef4444' : '#9ca3af'}
                  />
                </Pressable>
              </View>
            </View>
          </Pressable>
        ))}

        {/* Loading indicator */}
        <View style={styles.loadingContainer}>
          <View style={styles.loadingDots}>
            <View style={[styles.dot, { backgroundColor: theme.primary, opacity: 0.2 }]} />
            <View style={[styles.dot, { backgroundColor: theme.primary, opacity: 0.2 }]} />
            <View style={[styles.dot, { backgroundColor: theme.primary, opacity: 0.2 }]} />
          </View>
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
  searchHeader: {
    paddingTop: 48,
    paddingBottom: 8,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
  },
  searchInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.04,
    shadowRadius: 30,
    elevation: 4,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
    padding: 0,
  },
  clearButton: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButton: {
    fontSize: 15,
    fontWeight: '600',
  },
  filterScroll: {
    marginHorizontal: -20,
  },
  filterContainer: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    gap: 10,
  },
  filterChip: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  filterChipText: {
    fontSize: 14,
    letterSpacing: 0.3,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingTop: 8,
  },
  resultsLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1.2,
  },
  resultsBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  resultsBadgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  quoteCard: {
    borderRadius: 12,
    padding: 24,
    marginBottom: 20,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 8,
    elevation: 1,
  },
  quoteContent: {
    position: 'relative',
    marginBottom: 16,
  },
  quoteMarkLarge: {
    position: 'absolute',
    left: -8,
    top: -8,
    fontSize: 36,
    lineHeight: 36,
  },
  quoteText: {
    fontSize: 20,
    lineHeight: 32,
    fontWeight: '500',
    letterSpacing: -0.2,
    position: 'relative',
    zIndex: 1,
  },
  highlightedText: {
    paddingHorizontal: 4,
    borderRadius: 4,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingTop: 16,
    marginTop: 8,
    borderTopWidth: 1,
  },
  authorInfo: {
    gap: 4,
  },
  authorName: {
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  categoryText: {
    fontSize: 12,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    padding: 4,
  },
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  loadingDots: {
    flexDirection: 'row',
    gap: 8,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
});
