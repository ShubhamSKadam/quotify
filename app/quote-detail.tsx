import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import {
    Pressable,
    StatusBar,
    StyleSheet,
    Text,
    useColorScheme,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';

export default function QuoteDetailScreen() {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? Colors.dark : Colors.light;
  const isDark = colorScheme === 'dark';

  // TODO: Get quote data from route params
  const quote = {
    text: 'The only way to do great work is to love what you do.',
    author: 'Steve Jobs',
    authorTitle: 'Co-founder, Apple Inc.',
    category: 'Motivation',
    collection: 'Daily Inspiration',
  };

  const handleClose = () => {
    router.back();
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      
      {/* Header */}
      <SafeAreaView edges={['top']} style={styles.header}>
        <Pressable 
          style={[styles.closeButton, {
            backgroundColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)',
          }]}
          onPress={handleClose}
        >
          <MaterialCommunityIcons name="close" size={28} color={theme.text} />
        </Pressable>
        <Text style={[styles.collectionText, { color: theme.textSecondary }]}>
          {quote.collection.toUpperCase()}
        </Text>
        <View style={styles.headerSpacer} />
      </SafeAreaView>

      {/* Main Quote Card */}
      <View style={styles.mainContent}>
        <View style={styles.cardContainer}>
          {/* Shadow/Depth Layer */}
          <View style={[styles.cardShadow, {
            backgroundColor: isDark ? 'rgba(47, 46, 54, 0.3)' : 'rgba(255, 255, 255, 0.4)',
          }]} />
          
          {/* Main Card */}
          <View style={[styles.quoteCard, {
            backgroundColor: isDark ? '#2f2e36' : '#ffffff',
            borderColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.5)',
          }]}>
            {/* Gradient Overlay */}
            <View style={[styles.gradientOverlay, {
              opacity: isDark ? 0.1 : 0.02,
            }]} />

            {/* Category Chip */}
            <View style={styles.categoryContainer}>
              <View style={[styles.categoryChip, {
                backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : '#ecebef',
                borderColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
              }]}>
                <Text style={[styles.categoryText, {
                  color: isDark ? '#c4b5fd' : theme.primary,
                }]}>
                  {quote.category.toUpperCase()}
                </Text>
              </View>
            </View>

            {/* Quote Content */}
            <View style={styles.quoteContent}>
              <View style={styles.quoteMarkContainer}>
                <MaterialCommunityIcons
                  name="format-quote-open"
                  size={36}
                  color={isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'}
                />
              </View>
              <Text style={[styles.quoteText, { color: theme.text }]}>
                {quote.text}
              </Text>
            </View>

            {/* Author Section */}
            <View style={styles.authorSection}>
              <View style={[styles.authorDivider, {
                backgroundColor: isDark ? 'rgba(255, 255, 255, 0.1)' : '#e5e7eb',
              }]} />
              <View style={styles.authorInfo}>
                <Text style={[styles.authorName, { color: theme.text }]}>
                  {quote.author.toUpperCase()}
                </Text>
                <Text style={[styles.authorTitle, { color: theme.textSecondary }]}>
                  {quote.authorTitle}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* Bottom Action Bar */}
      <SafeAreaView edges={['bottom']} style={styles.footer}>
        <View style={[styles.actionBar, {
          backgroundColor: isDark ? '#2f2e36' : '#ffffff',
          borderColor: isDark ? 'rgba(255, 255, 255, 0.05)' : '#f3f4f6',
        }]}>
          <Pressable style={styles.actionButton}>
            <MaterialCommunityIcons
              name="heart-outline"
              size={28}
              color={theme.textSecondary}
            />
          </Pressable>
          
          <View style={[styles.actionDivider, {
            backgroundColor: isDark ? 'rgba(255, 255, 255, 0.1)' : '#e5e7eb',
          }]} />
          
          <Pressable style={styles.actionButton}>
            <MaterialCommunityIcons
              name="bookmark-outline"
              size={28}
              color={theme.textSecondary}
            />
          </Pressable>
          
          <View style={[styles.actionDivider, {
            backgroundColor: isDark ? 'rgba(255, 255, 255, 0.1)' : '#e5e7eb',
          }]} />
          
          <Pressable style={styles.actionButton}>
            <MaterialCommunityIcons
              name="share-variant-outline"
              size={28}
              color={theme.textSecondary}
            />
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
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
    paddingHorizontal: 24,
    paddingTop: 48,
    paddingBottom: 16,
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  collectionText: {
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 1.5,
  },
  headerSpacer: {
    width: 40,
  },
  mainContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  cardContainer: {
    width: '100%',
    maxWidth: 400,
    height: '85%',
    position: 'relative',
  },
  cardShadow: {
    position: 'absolute',
    bottom: -12,
    left: 16,
    right: 16,
    height: 48,
    borderRadius: 40,
  },
  quoteCard: {
    flex: 1,
    borderRadius: 40,
    padding: 32,
    justifyContent: 'space-between',
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.08,
    shadowRadius: 40,
    elevation: 8,
    position: 'relative',
    overflow: 'hidden',
  },
  gradientOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '50%',
    backgroundColor: '#000',
  },
  categoryContainer: {
    alignItems: 'center',
  },
  categoryChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 1,
  },
  quoteContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 32,
  },
  quoteMarkContainer: {
    marginBottom: 24,
    opacity: 0.1,
  },
  quoteText: {
    fontSize: 32,
    lineHeight: 44,
    fontWeight: '500',
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  authorSection: {
    alignItems: 'center',
    gap: 16,
  },
  authorDivider: {
    width: 48,
    height: 1,
  },
  authorInfo: {
    alignItems: 'center',
    gap: 4,
  },
  authorName: {
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  authorTitle: {
    fontSize: 12,
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    paddingTop: 16,
  },
  actionBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 24,
    maxWidth: 320,
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
    borderWidth: 1,
  },
  actionButton: {
    padding: 4,
  },
  actionDivider: {
    width: 1,
    height: 24,
  },
});
