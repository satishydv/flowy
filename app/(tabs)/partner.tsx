import React from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors, Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function PartnerScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  return (
    <ThemedView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <ThemedText style={[styles.headerTitle, { color: theme.text }]}>Hi, Alex</ThemedText>
            <ThemedText style={[styles.headerSubtitle, { color: theme.subtext }]}>Here's Sarah's update</ThemedText>
          </View>
          <TouchableOpacity style={[styles.settingsButton, { backgroundColor: theme.card }]}>
            <IconSymbol name="gearshape.fill" size={24} color={theme.text} />
          </TouchableOpacity>
        </View>

        {/* Phase Card */}
        <Animated.View entering={FadeInDown.duration(600)}>
          <LinearGradient
            colors={['#FF5F9E', '#FF8FB1']}
            style={styles.phaseCard}
          >
            <View style={styles.phaseHeader}>
              <View style={styles.phaseBadge}>
                <IconSymbol name="house.fill" size={14} color="#FFF" />
                <ThemedText style={styles.phaseBadgeText}>Period Phase</ThemedText>
              </View>
              <ThemedText style={styles.dayCounter}>Day 1</ThemedText>
            </View>

            <View style={styles.iconContainer}>
              <View style={styles.moonCircle}>
                <IconSymbol name="house.fill" size={40} color="#FF4D8D" />
              </View>
            </View>

            <ThemedText style={styles.phaseTitle}>Comfort & Care</ThemedText>
            <ThemedText style={styles.phaseDescription}>
              Sarah might be feeling tired or experiencing cramps. Extra patience and warm hugs go a long way today.
            </ThemedText>
          </LinearGradient>
        </Animated.View>

        {/* Ways to Support */}
        <ThemedText style={[styles.sectionTitle, { color: theme.text }]}>✨ Ways to Support</ThemedText>
        <View style={styles.supportGrid}>
          {[
            { title: 'Check In', sub: 'Send a text', icon: 'paperplane.fill', color: '#4AB9E6' },
            { title: 'Comfort', sub: 'Send love', icon: 'heart.fill', color: '#FF4D8D' },
            { title: 'Call', sub: 'Voice call', icon: 'house.fill', color: '#4CAF50' },
            { title: 'Plan', sub: 'Date night', icon: 'calendar', color: '#9075D8' },
          ].map((item, index) => (
            <TouchableOpacity key={index} style={[styles.supportCard, { backgroundColor: theme.card }]}>
              <View style={[styles.supportIconBg, { backgroundColor: item.color + '15' }]}>
                <IconSymbol name={item.icon as any} size={24} color={item.color} />
              </View>
              <ThemedText style={[styles.supportCardTitle, { color: theme.text }]}>{item.title}</ThemedText>
              <ThemedText style={[styles.supportCardSub, { color: theme.subtext }]}>{item.sub}</ThemedText>
            </TouchableOpacity>
          ))}
        </View>

        {/* Info Box */}
        <View style={[styles.infoBox, { backgroundColor: theme.card }]}>
          <View style={styles.infoIconBg}>
            <ThemedText style={styles.infoIcon}>i</ThemedText>
          </View>
          <View style={styles.infoContent}>
            <ThemedText style={[styles.infoTitle, { color: theme.text }]}>Did you know?</ThemedText>
            <ThemedText style={[styles.infoText, { color: theme.subtext }]}>
              During the period phase, hormone levels are shifting. This can affect energy, mood, and even appetite.
            </ThemedText>
            <TouchableOpacity>
              <ThemedText style={styles.readMore}>Read more →</ThemedText>
            </TouchableOpacity>
          </View>
        </View>

        {/* Coming Up */}
        <ThemedText style={[styles.sectionTitle, { color: theme.text }]}>Coming Up</ThemedText>
        <View style={[styles.comingUpCard, { backgroundColor: theme.card }]}>
          <View style={[styles.dateBox, { borderRightColor: theme.border }]}>
            <ThemedText style={[styles.dateNum, { color: theme.text }]}>22</ThemedText>
            <ThemedText style={[styles.dateMonth, { color: theme.subtext }]}>JAN</ThemedText>
          </View>
          <View style={styles.comingUpContent}>
            <ThemedText style={[styles.comingUpTitle, { color: theme.text }]}>Next Period Expected</ThemedText>
            <ThemedText style={[styles.comingUpSub, { color: theme.subtext }]}>Approximate date</ThemedText>
          </View>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontFamily: Fonts.serifBlack,
  },
  headerSubtitle: {
    fontSize: 16,
    fontFamily: Fonts.medium,
    marginTop: 2,
  },
  settingsButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  phaseCard: {
    borderRadius: 30,
    padding: 24,
    marginBottom: 30,
  },
  phaseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  phaseBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    gap: 6,
  },
  phaseBadgeText: {
    color: '#FFF',
    fontSize: 12,
    fontFamily: Fonts.bold,
  },
  dayCounter: {
    color: '#FFF',
    fontSize: 14,
    fontFamily: Fonts.bold,
    opacity: 0.9,
  },
  iconContainer: {
    alignItems: 'center',
    marginVertical: 10,
  },
  moonCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  phaseTitle: {
    color: '#FFF',
    fontSize: 32,
    fontFamily: Fonts.serifBlack,
    textAlign: 'center',
    marginTop: 20,
  },
  phaseDescription: {
    color: '#FFF',
    fontSize: 16,
    fontFamily: Fonts.medium,
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 22,
    opacity: 0.9,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: Fonts.extraBold,
    marginBottom: 16,
    marginTop: 10,
  },
  supportGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  supportCard: {
    width: '48%',
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  supportIconBg: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  supportCardTitle: {
    fontSize: 16,
    fontFamily: Fonts.bold,
    marginBottom: 4,
  },
  supportCardSub: {
    fontSize: 12,
    fontFamily: Fonts.regular,
  },
  infoBox: {
    borderRadius: 25,
    padding: 20,
    flexDirection: 'row',
    marginBottom: 30,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  infoIconBg: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFEAF1',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  infoIcon: {
    color: '#FF4D8D',
    fontSize: 18,
    fontFamily: Fonts.extraBold,
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 18,
    fontFamily: Fonts.bold,
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    fontFamily: Fonts.regular,
    lineHeight: 20,
    marginBottom: 12,
  },
  readMore: {
    color: '#FF4D8D',
    fontSize: 14,
    fontFamily: Fonts.bold,
  },
  comingUpCard: {
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  dateBox: {
    width: 60,
    alignItems: 'center',
    borderRightWidth: 1,
    paddingRight: 16,
    marginRight: 16,
  },
  dateNum: {
    fontSize: 24,
    fontFamily: Fonts.extraBold,
  },
  dateMonth: {
    fontSize: 12,
    fontFamily: Fonts.bold,
  },
  comingUpContent: {
    flex: 1,
  },
  comingUpTitle: {
    fontSize: 16,
    fontFamily: Fonts.bold,
  },
  comingUpSub: {
    fontSize: 12,
    fontFamily: Fonts.regular,
  },
});
