import React from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity, ImageBackground } from 'react-native';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors, Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function InsightsScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  return (
    <ThemedView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <ThemedText style={[styles.title, { color: theme.text }]}>Insights & Learn</ThemedText>
          <ThemedText style={[styles.subtitle, { color: theme.subtext }]}>Understand your body better.</ThemedText>
        </View>

        {/* Featured Card */}
        <Animated.View entering={FadeInDown.duration(600)}>
          <TouchableOpacity activeOpacity={0.9}>
            <LinearGradient
              colors={['#4AB9E6', '#9075D8']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.featuredCard}
            >
              <View style={styles.badgeContainer}>
                <ThemedText style={styles.badgeText}>ESSENTIAL GUIDE</ThemedText>
              </View>
              <ThemedText style={styles.featuredTitle}>Cycle Phases{'\n'}Explained</ThemedText>
              <ThemedText style={styles.featuredDesc}>
                Your cycle is made up of four phases: Menstrual, Follicular, Ovulation, and Luteal. Understand your body's rhythm.
              </ThemedText>
              <TouchableOpacity style={styles.readGuideBtn}>
                <ThemedText style={styles.readGuideText}>Read full guide →</ThemedText>
              </TouchableOpacity>
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>

        {/* Daily Reads */}
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleContainer}>
            <IconSymbol name="house.fill" size={18} color={theme.primary} />
            <ThemedText style={[styles.sectionTitle, { color: theme.text }]}>Daily Reads</ThemedText>
          </View>
        </View>

        <View style={styles.readsGrid}>
          {[
            { tag: 'HEALTH', time: '4 min', title: 'What is PCOS?', desc: 'Polycystic Ovary Syndrome (PCOS) is...', color: '#FF4D8D' },
            { tag: 'WELLNESS', time: '5 min', title: 'Managing PMS', desc: 'Simple lifestyle changes that can he...', color: '#4AB9E6' },
            { tag: 'NUTRITION', time: '3 min', title: 'Cycle Syncing', desc: 'How to eat for your cycle phases...', color: '#9075D8' },
            { tag: 'MINDSET', time: '6 min', title: 'Stress & Periods', desc: 'How stress impacts your monthly...', color: '#4CAF50' },
          ].map((item, index) => (
            <TouchableOpacity key={index} style={[styles.readCard, { backgroundColor: theme.card }]}>
              <View style={[styles.cardImagePlaceholder, { backgroundColor: theme.background }]} />
              <View style={styles.cardContent}>
                <View style={styles.cardMeta}>
                  <ThemedText style={[styles.cardTag, { color: item.color }]}>{item.tag}</ThemedText>
                  <ThemedText style={[styles.cardTime, { color: theme.subtext }]}>{item.time}</ThemedText>
                </View>
                <ThemedText style={[styles.cardTitle, { color: theme.text }]}>{item.title}</ThemedText>
                <ThemedText style={[styles.cardDesc, { color: theme.subtext }]} numberOfLines={2}>{item.desc}</ThemedText>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 30,
  },
  title: {
    fontSize: 32,
    fontFamily: Fonts.serifBlack,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: Fonts.medium,
    marginTop: 4,
  },
  featuredCard: {
    borderRadius: 30,
    padding: 24,
    height: 280,
    justifyContent: 'flex-end',
    marginBottom: 30,
  },
  badgeContainer: {
    position: 'absolute',
    top: 20,
    left: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  badgeText: {
    color: '#FFF',
    fontSize: 12,
    fontFamily: Fonts.extraBold,
    letterSpacing: 1,
  },
  featuredTitle: {
    color: '#FFF',
    fontSize: 32,
    fontFamily: Fonts.serifBlack,
    lineHeight: 38,
    marginBottom: 12,
  },
  featuredDesc: {
    color: '#FFF',
    fontSize: 14,
    fontFamily: Fonts.medium,
    opacity: 0.9,
    lineHeight: 20,
    marginBottom: 20,
  },
  readGuideBtn: {
    alignSelf: 'flex-start',
  },
  readGuideText: {
    color: '#FFF',
    fontSize: 16,
    fontFamily: Fonts.bold,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionTitle: {
    fontSize: 22,
    fontFamily: Fonts.extraBold,
  },
  readsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  readCard: {
    width: '48%',
    borderRadius: 20,
    marginBottom: 20,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  cardImagePlaceholder: {
    height: 100,
  },
  cardContent: {
    padding: 12,
  },
  cardMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  cardTag: {
    fontSize: 10,
    fontFamily: Fonts.extraBold,
    letterSpacing: 0.5,
  },
  cardTime: {
    fontSize: 10,
  },
  cardTitle: {
    fontSize: 16,
    fontFamily: Fonts.bold,
    marginBottom: 6,
  },
  cardDesc: {
    fontSize: 12,
    fontFamily: Fonts.regular,
    lineHeight: 16,
  },
});
