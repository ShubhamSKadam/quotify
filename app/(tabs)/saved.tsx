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

const SAVED_QUOTES = [
  {
    id: 1,
    text: 'The only way to do great work is to love what you do.',
    author: 'Steve Jobs',
    category: 'Work',
    date: 'Oct 24',
  },
  {
    id: 2,
    text: 'In the middle of difficulty lies opportunity.',
    author: 'Albert Einstein',
    category: 'Wisdom',
    date: 'Sep 12',
  },
  {
    id: 3,
    text: "Believe you can and you're halfway there.",
    author: 'Theodore Roosevelt',
    category: 'Motivation',
    date: 'Aug 05',
  },
];

export default function SavedScreen() {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? Colors.dark : Colors.light;
  const isDark = colorScheme === 'dark';

  return (
    <SafeAreaView 
      style={[styles.container, { backgroundColor: theme.background }]}
      edges={['top']}
    >
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      
      {/* Header */}
      <View style={[styles.header, {
        backgroundColor: isDark ? 'rgba(36, 35, 41, 0.9)' : 'rgba(247, 247, 247, 0.9)',
      }]}>
        <Text style={[styles.headerTitle, { color: theme.primary }]}>Favorites</Text>
        <Pressable style={[styles.sortButton, {
          backgroundColor: isDark ? 'rgba(76, 62, 116, 0.2)' : 'rgba(76, 62, 116, 0.1)',
        }]}>
          <MaterialCommunityIcons 
            name="sort" 
            size={24} 
            color={theme.primary} 
          />
        </Pressable>
      </View>

      {/* Quote Cards List */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {SAVED_QUOTES.map((quote) => (
          <Pressable
            key={quote.id}
            style={[styles.quoteCard, {
              backgroundColor: isDark ? '#333236' : '#ffffff',
            }]}
            onPress={() => router.push('/quote-detail')}
          >
            {/* Header: Category and Date */}
            <View style={styles.cardHeader}>
              <View style={[styles.categoryTag, {
                backgroundColor: isDark ? 'rgba(76, 62, 116, 0.2)' : 'rgba(76, 62, 116, 0.05)',
              }]}>
                <Text style={[styles.categoryText, { color: theme.primary }]}>
                  #{quote.category.toUpperCase()}
                </Text>
              </View>
              <Text style={[styles.dateText, { color: theme.textSecondary }]}>
                {quote.date}
              </Text>
            </View>

            {/* Quote Text */}
            <Text style={[styles.quoteText, { color: theme.text }]}>
              "{quote.text}"
            </Text>

            {/* Footer: Author and Actions */}
            <View style={styles.cardFooter}>
              <Text style={[styles.authorText, { color: theme.textSecondary }]}>
                — {quote.author}
              </Text>
              <View style={styles.actionButtons}>
                <Pressable 
                  style={[styles.actionButton, {
                    backgroundColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                  }]}
                >
                  <MaterialCommunityIcons 
                    name="content-copy" 
                    size={20} 
                    color={isDark ? '#9ca3af' : '#6b7280'} 
                  />
                </Pressable>
                <Pressable 
                  style={[styles.actionButton, {
                    backgroundColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                  }]}
                >
                  <MaterialCommunityIcons 
                    name="share-variant-outline" 
                    size={20} 
                    color={isDark ? '#9ca3af' : '#6b7280'} 
                  />
                </Pressable>
                <Pressable 
                  style={[styles.actionButton, styles.favoriteButton, {
                    backgroundColor: isDark ? 'rgba(76, 62, 116, 0.2)' : 'rgba(76, 62, 116, 0.05)',
                  }]}
                >
                  <MaterialCommunityIcons 
                    name="heart" 
                    size={20} 
                    color={theme.primary} 
                  />
                </Pressable>
              </View>
            </View>
          </Pressable>
        ))}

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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  headerTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    letterSpacing: -0.5,
  },
  sortButton: {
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
    paddingHorizontal: 24,
    paddingTop: 8,
    gap: 24,
  },
  quoteCard: {
    padding: 24,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  categoryTag: {
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 12,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  dateText: {
    fontSize: 12,
    opacity: 0.6,
  },
  quoteText: {
    fontSize: 22,
    fontWeight: 'bold',
    lineHeight: 32,
    marginBottom: 24,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  authorText: {
    fontSize: 14,
    fontStyle: 'italic',
    fontWeight: '500',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  favoriteButton: {},
});
