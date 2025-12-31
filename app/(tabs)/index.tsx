import React, { useRef, useMemo, useState, useCallback } from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity, Dimensions, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors, Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import BottomSheet, { BottomSheetScrollView, BottomSheetBackdrop } from '@gorhom/bottom-sheet';

const { width } = Dimensions.get('window');

const DAYS = [
  { day: '29', label: 'M', active: false, hasDot: true, dotColor: '#FF4D8D' },
  { day: '30', label: 'T', active: true, hasDot: false },
  { day: '31', label: 'W', active: false, hasDot: true, dotColor: '#FF4D8D' },
  { day: '1', label: 'T', active: false, hasDot: false },
  { day: '2', label: 'F', active: false, hasDot: false },
  { day: '3', label: 'S', active: false, hasDot: true, dotColor: '#4AB9E6' },
  { day: '4', label: 'S', active: false, hasDot: true, dotColor: '#4AB9E6' },
];

const FLOW_OPTIONS = [
  { label: 'Spotting', drops: 1 },
  { label: 'Light', drops: 2 },
  { label: 'Medium', drops: 3 },
  { label: 'Heavy', drops: 4 },
];

const SYMPTOMS = [
  { label: 'Cramps', icon: 'heart.fill' },
  { label: 'Headache', icon: 'drop.fill' },
  { label: 'Bloating', icon: 'drop.fill' },
  { label: 'Tender', icon: 'heart.fill' },
  { label: 'Acne', icon: 'face.smiling' },
  { label: 'Backache', icon: 'house.fill' },
  { label: 'Fatigue', icon: 'bed.double.fill' },
  { label: 'Mood Swings', icon: 'face.smiling' },
];

const MOODS = [
  { emoji: '😊', label: 'Happy', color: '#FFD700' },
  { emoji: '😌', label: 'Calm', color: '#90EE90' },
  { emoji: '😔', label: 'Sad', color: '#ADD8E6' },
  { emoji: '😰', label: 'Anxious', color: '#FFB6C1' },
  { emoji: '😠', label: 'Angry', color: '#FF6347' },
];

const DISCHARGE = ['None', 'Sticky', 'Creamy', 'Egg White'];

export default function HomeScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  // Bottom Sheet logic
  const bottomSheetRef = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ['94%'], []);
  
  const handleOpenLog = () => {
    bottomSheetRef.current?.expand();
  };

  const handleCloseLog = () => {
    bottomSheetRef.current?.close();
  };

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        disappearsAt={-1}
        appearsAt={0}
        opacity={0.5}
      />
    ),
    []
  );

  // Form states
  const [flow, setFlow] = useState('Spotting');
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>(['Cramps']);
  const [mood, setMood] = useState('Calm');
  const [discharge, setDischarge] = useState('Sticky');
  const [sleep, setSleep] = useState('8');
  const [water, setWater] = useState('4');

  const toggleSymptom = (s: string) => {
    setSelectedSymptoms(prev => 
      prev.includes(s) ? prev.filter(i => i !== s) : [...prev, s]
    );
  };

  return (
    <ThemedView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <Animated.View entering={FadeInDown.delay(100)} style={styles.header}>
          <View>
            <ThemedText style={[styles.greeting, { color: theme.subtext }]}>HELLO, BEAUTIFUL</ThemedText>
            <ThemedText style={[styles.dateTitle, { color: theme.text }]}>Tuesday, Dec 30</ThemedText>
          </View>
          <TouchableOpacity style={[styles.calendarButton, { backgroundColor: theme.card }]}>
            <IconSymbol name="calendar" size={24} color={theme.text} />
          </TouchableOpacity>
        </Animated.View>

        {/* Horizontal Calendar Strip */}
        <Animated.View entering={FadeInDown.delay(200)} style={styles.calendarContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.daysScroll}>
            {DAYS.map((item, index) => (
              <View key={index} style={styles.dayColumn}>
                <ThemedText style={[styles.dayLabel, { color: theme.subtext }]}>{item.label}</ThemedText>
                <TouchableOpacity
                  style={[
                    styles.dayButton,
                    { backgroundColor: theme.card },
                    item.active && { backgroundColor: theme.dark === '#FFFFFF' ? theme.primary : theme.dark },
                    !item.active && item.hasDot && item.dotColor === '#FF4D8D' && styles.periodDayBackground,
                    !item.active && item.hasDot && item.dotColor === '#4AB9E6' && styles.fertileDayBackground,
                  ]}>
                  <ThemedText style={[styles.dayNumber, { color: theme.text }, item.active && { color: theme.dark === '#FFFFFF' ? '#FFF' : '#FFF' }, !item.active && item.hasDot && item.dotColor === '#FF4D8D' && { color: '#FF4D8D' }]}>{item.day}</ThemedText>
                  {item.hasDot && <View style={[styles.dot, { backgroundColor: item.dotColor }]} />}
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>
        </Animated.View>

        {/* Main Indicator - 3D Bubble */}
        <Animated.View entering={FadeInUp.springify()} style={styles.indicatorWrapper}>
          <View style={styles.bubbleContainer}>
            <View style={styles.outerGlow} />
            <LinearGradient colors={['#FF69B4', '#FF1493', '#C71585']} style={styles.bubble}>
              <View style={styles.bubbleHighlight} />
              <View style={styles.bubbleContent}>
                <ThemedText style={[styles.periodLabel, { color: '#FFF' }]}>PERIOD</ThemedText>
                <ThemedText style={[styles.dayValue, { color: '#FFF' }]}>Day 1</ThemedText>
              </View>
              <LinearGradient colors={['transparent', 'rgba(255, 255, 255, 0.2)']} style={styles.bottomReflection} />
            </LinearGradient>
            <View style={styles.floatingParticle} />
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(400)} style={styles.statusContainer}>
          <ThemedText style={[styles.statusText, { color: theme.text }]}>Time to rest & recharge 🌸</ThemedText>
        </Animated.View>

        {/* Log Today Button */}
        <Animated.View entering={FadeInDown.delay(500)} style={styles.buttonContainer}>
          <TouchableOpacity 
            onPress={handleOpenLog}
            style={[styles.logButton, { backgroundColor: theme.dark === '#FFFFFF' ? theme.primary : theme.dark }]}
          >
            <IconSymbol name="chevron.right" size={20} color="#FFF" style={{ transform: [{ rotate: '-90deg' }], marginRight: 8 }} />
            <ThemedText style={styles.logButtonText}>Log Today</ThemedText>
          </TouchableOpacity>
        </Animated.View>

        {/* Daily Reads */}
        <Animated.View entering={FadeInDown.delay(600)} style={styles.sectionHeader}>
          <ThemedText style={[styles.sectionTitle, { color: theme.text }]}>Daily Reads</ThemedText>
          <TouchableOpacity>
            <ThemedText style={[styles.viewAll, { color: theme.subtext }]}>VIEW ALL</ThemedText>
          </TouchableOpacity>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(700)}>
          {[
            {
              label: 'WELLNESS',
              title: 'Hydration Essentials',
              desc: 'Discover why drinking 2L of water today can dramatically reduce bloating and improve skin.',
              time: '5 min read',
              colors: ['#FF9A9E', '#FAD0C4'],
            },
            {
              label: 'ENERGY',
              title: 'Harnessing High Energy',
              desc: 'Your estrogen is rising. Learn how to channel this energy spike into productive workouts.',
              time: '3 min read',
              colors: ['#A18CD1', '#FBC2EB'],
            },
          ].map((item, index) => (
            <TouchableOpacity key={index} style={[styles.readCard, { backgroundColor: theme.card }]}>
              <LinearGradient colors={item.colors} style={styles.cardHeader}>
                <View style={styles.labelBadge}>
                  <ThemedText style={styles.labelText}>{item.label}</ThemedText>
                </View>
              </LinearGradient>
              <View style={styles.cardBody}>
                <ThemedText style={[styles.cardTitle, { color: theme.text }]}>{item.title}</ThemedText>
                <ThemedText style={[styles.cardDesc, { color: theme.subtext }]}>{item.desc}</ThemedText>
                <View style={[styles.cardFooter, { borderTopColor: theme.border }]}>
                  <View style={styles.footerLeft}>
                    <ThemedText style={[styles.readArticle, { color: theme.text }]}>Read Article</ThemedText>
                    <View style={[styles.dotSeparator, { backgroundColor: theme.border }]} />
                    <ThemedText style={[styles.readTime, { color: theme.subtext }]}>{item.time}</ThemedText>
                  </View>
                  <IconSymbol name="chevron.right" size={16} color={theme.subtext} />
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </Animated.View>
        
        <View style={styles.spacer} />
      </ScrollView>

      {/* REFINED LOG BOTTOM SHEET */}
      <BottomSheet
        ref={bottomSheetRef}
        index={-1}
        snapPoints={snapPoints}
        enablePanDownToClose
        backdropComponent={renderBackdrop}
        handleIndicatorStyle={{ backgroundColor: theme.icon, width: 40 }}
        backgroundStyle={{ backgroundColor: theme.card, borderRadius: 40 }}
      >
        <View style={[styles.bsHeader, { borderBottomColor: theme.border }]}>
          <TouchableOpacity onPress={handleCloseLog} style={styles.bsCloseBtn}>
            <ThemedText style={[styles.bsCloseText, { color: theme.subtext }]}>Cancel</ThemedText>
          </TouchableOpacity>
          <ThemedText style={[styles.bsHeaderTitle, { color: theme.text }]}>Log Symptoms</ThemedText>
          <TouchableOpacity onPress={handleCloseLog}>
            <ThemedText style={[styles.bsSaveText, { color: theme.primary }]}>Save</ThemedText>
          </TouchableOpacity>
        </View>

        <BottomSheetScrollView contentContainerStyle={[styles.bsContent, { backgroundColor: theme.card }]}>
          <ThemedText style={[styles.bsDateLabel, { color: theme.subtext }]}>MONDAY, DECEMBER 29TH</ThemedText>

          {/* Menstruation - drops style */}
          <View style={styles.bsSectionContainer}>
            <ThemedText style={[styles.bsSectionTitleMain, { color: theme.text }]}>Menstruation</ThemedText>
            <View style={styles.bsFlowGrid}>
              {FLOW_OPTIONS.map((opt) => (
                <TouchableOpacity
                  key={opt.label}
                  onPress={() => setFlow(opt.label)}
                  style={styles.bsFlowItem}
                >
                  <View style={[
                    styles.bsFlowCircle,
                    flow === opt.label ? { backgroundColor: theme.primary } : { backgroundColor: theme.background }
                  ]}>
                    <IconSymbol 
                      name="drop.fill" 
                      size={20} 
                      color={flow === opt.label ? '#FFF' : theme.icon} 
                    />
                  </View>
                  <ThemedText style={[styles.bsFlowLabel, { color: theme.subtext }, flow === opt.label && { fontWeight: '800', color: theme.primary }]}>
                    {opt.label}
                  </ThemedText>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Symptoms - Icons grid */}
          <View style={styles.bsSectionContainer}>
            <View style={styles.bsSectionTitleRow}>
              <ThemedText style={[styles.bsSectionTitleMain, { color: theme.text }]}>Symptoms</ThemedText>
              <TouchableOpacity><ThemedText style={[styles.bsSeeAll, { color: theme.subtext }]}>See all</ThemedText></TouchableOpacity>
            </View>
            <View style={styles.bsSymptomsGrid}>
              {SYMPTOMS.map((s) => (
                <TouchableOpacity
                  key={s.label}
                  onPress={() => toggleSymptom(s.label)}
                  style={styles.bsSymptomItem}
                >
                  <View style={[
                    styles.bsSymptomCircle,
                    selectedSymptoms.includes(s.label) ? { backgroundColor: theme.tertiary } : { backgroundColor: theme.background }
                  ]}>
                    <IconSymbol 
                      name={s.icon as any} 
                      size={24} 
                      color={selectedSymptoms.includes(s.label) ? '#FFF' : theme.icon} 
                    />
                  </View>
                  <ThemedText style={[styles.bsSymptomLabel, { color: theme.subtext }, selectedSymptoms.includes(s.label) && { fontWeight: '700', color: theme.tertiary }]}>
                    {s.label}
                  </ThemedText>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Mood - Colored Emojis */}
          <View style={styles.bsSectionContainer}>
            <ThemedText style={[styles.bsSectionTitleMain, { color: theme.text }]}>Mood</ThemedText>
            <View style={styles.bsMoodsGrid}>
              {MOODS.map((m) => (
                <TouchableOpacity
                  key={m.label}
                  onPress={() => setMood(m.label)}
                  style={styles.bsMoodItem}
                >
                  <View style={[
                    styles.bsMoodCircle,
                    mood === m.label ? { backgroundColor: m.color, shadowOpacity: 0.3 } : { backgroundColor: theme.background }
                  ]}>
                    <ThemedText style={{ fontSize: 32 }}>{m.emoji}</ThemedText>
                  </View>
                  <ThemedText style={[styles.bsMoodLabel, { color: theme.subtext }, mood === m.label && { fontWeight: '700', color: m.color }]}>
                    {m.label}
                  </ThemedText>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Discharge */}
          <View style={styles.bsSectionContainer}>
            <ThemedText style={[styles.bsSectionTitleMain, { color: theme.text }]}>Discharge</ThemedText>
            <View style={styles.bsDischargeRow}>
              {DISCHARGE.map((d) => (
                <TouchableOpacity
                  key={d}
                  onPress={() => setDischarge(d)}
                  style={[
                    styles.bsDischargePill,
                    discharge === d ? { backgroundColor: theme.secondary } : { backgroundColor: theme.background }
                  ]}
                >
                  <ThemedText style={[styles.bsDischargeText, { color: theme.text }, discharge === d && { color: '#FFF' }]}>{d}</ThemedText>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Sleep & Water */}
          <View style={styles.bsMetricsRow}>
            <View style={[styles.bsMetricBox, { backgroundColor: theme.background }]}>
              <View style={styles.bsMetricHeader}>
                <IconSymbol name="bed.double.fill" size={18} color={theme.tertiary} />
                <ThemedText style={[styles.bsMetricTitle, { color: theme.text }]}>Sleep</ThemedText>
              </View>
              <TextInput 
                style={[styles.bsMetricInput, { color: theme.text }]} 
                value={sleep} 
                onChangeText={setSleep} 
                keyboardType="numeric" 
                placeholder="0"
                placeholderTextColor={theme.subtext}
              />
              <ThemedText style={[styles.bsMetricUnit, { color: theme.subtext }]}>hours</ThemedText>
            </View>
            <View style={[styles.bsMetricBox, { backgroundColor: theme.background }]}>
              <View style={styles.bsMetricHeader}>
                <IconSymbol name="waterbottle.fill" size={18} color={theme.secondary} />
                <ThemedText style={[styles.bsMetricTitle, { color: theme.text }]}>Water</ThemedText>
              </View>
              <TextInput 
                style={[styles.bsMetricInput, { color: theme.text }]} 
                value={water} 
                onChangeText={setWater} 
                keyboardType="numeric" 
                placeholder="0"
                placeholderTextColor={theme.subtext}
              />
              <ThemedText style={[styles.bsMetricUnit, { color: theme.subtext }]}>glasses</ThemedText>
            </View>
          </View>

          <View style={styles.bsSpacer} />
        </BottomSheetScrollView>
      </BottomSheet>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 60 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  greeting: { fontSize: 13, fontFamily: Fonts.extraBold, letterSpacing: 1.5 },
  dateTitle: { fontSize: 32, fontFamily: Fonts.serifBlack, marginTop: 4 },
  calendarButton: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center', elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 10 },
  calendarContainer: { marginBottom: 40 },
  daysScroll: { paddingVertical: 10 },
  dayColumn: { alignItems: 'center', marginRight: 12 },
  dayLabel: { fontSize: 12, fontFamily: Fonts.bold, marginBottom: 8 },
  dayButton: { width: 48, height: 56, borderRadius: 20, justifyContent: 'center', alignItems: 'center', elevation: 1, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 5 },
  dayNumber: { fontSize: 16, fontFamily: Fonts.bold },
  dot: { width: 4, height: 4, borderRadius: 2, marginTop: 4 },
  periodDayBackground: { backgroundColor: '#FFEAF1' },
  fertileDayBackground: { backgroundColor: '#E3F4FD' },
  indicatorWrapper: { alignItems: 'center', marginBottom: 40, marginTop: 10 },
  bubbleContainer: { width: width * 0.82, height: width * 0.82, justifyContent: 'center', alignItems: 'center', position: 'relative' },
  outerGlow: { position: 'absolute', width: '100%', height: '100%', borderRadius: (width * 0.82) / 2, backgroundColor: '#FF4D8D', opacity: 0.15, transform: [{ scale: 1.05 }] },
  bubble: { width: '100%', height: '100%', borderRadius: (width * 0.82) / 2, overflow: 'hidden', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.3)', elevation: 15, shadowColor: '#FF1493', shadowOffset: { width: 0, height: 15 }, shadowOpacity: 0.4, shadowRadius: 25 },
  bubbleHighlight: { position: 'absolute', top: '5%', width: '70%', height: '40%', borderRadius: width * 0.3, backgroundColor: 'rgba(255, 255, 255, 0.4)', opacity: 0.8 },
  bubbleContent: { justifyContent: 'center', alignItems: 'center', zIndex: 10 },
  periodLabel: { color: '#1E1E2D', fontSize: 16, fontFamily: Fonts.extraBold, letterSpacing: 2, opacity: 0.8 },
  dayValue: { color: '#1E1E2D', fontSize: 72, fontFamily: Fonts.serifBlack, marginTop: 0 },
  bottomReflection: { position: 'absolute', bottom: 0, left: 0, right: 0, height: '30%' },
  floatingParticle: { position: 'absolute', top: -15, width: 25, height: 25, borderRadius: 12.5, backgroundColor: 'rgba(255, 255, 255, 0.9)', elevation: 5, shadowColor: '#FFF', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.5, shadowRadius: 10 },
  statusContainer: { alignItems: 'center', marginBottom: 30 },
  statusText: { fontSize: 18, fontFamily: Fonts.medium, textAlign: 'center' },
  buttonContainer: { alignItems: 'center', marginBottom: 40 },
  logButton: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 32, paddingVertical: 18, borderRadius: 30, elevation: 5, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8 },
  logButtonText: { color: '#FFF', fontSize: 18, fontFamily: Fonts.bold },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 20, marginTop: 10 },
  sectionTitle: { fontSize: 24, fontFamily: Fonts.extraBold },
  viewAll: { fontSize: 12, fontFamily: Fonts.bold, letterSpacing: 1 },
  readCard: { borderRadius: 25, marginBottom: 20, overflow: 'hidden', elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.08, shadowRadius: 12 },
  cardHeader: { height: 140, padding: 16 },
  labelBadge: { backgroundColor: '#FFF', alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  labelText: { fontSize: 10, fontFamily: Fonts.extraBold, color: '#1E1E2D', letterSpacing: 0.5 },
  cardBody: { padding: 20 },
  cardTitle: { fontSize: 20, fontFamily: Fonts.extraBold, marginBottom: 8 },
  cardDesc: { fontSize: 14, fontFamily: Fonts.regular, lineHeight: 20, marginBottom: 16 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 16, borderTopWidth: 1 },
  footerLeft: { flexDirection: 'row', alignItems: 'center' },
  readArticle: { fontSize: 14, fontFamily: Fonts.bold },
  dotSeparator: { width: 3, height: 3, borderRadius: 1.5, marginHorizontal: 8 },
  readTime: { fontSize: 14, fontFamily: Fonts.regular },
  spacer: { height: 30 },

  // REFINED BOTTOM SHEET STYLES
  bsHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24, paddingVertical: 20, borderBottomWidth: 1 },
  bsCloseText: { fontSize: 16, fontFamily: Fonts.bold },
  bsHeaderTitle: { fontSize: 18, fontFamily: Fonts.extraBold },
  bsSaveText: { fontSize: 16, fontFamily: Fonts.extraBold },
  bsContent: { paddingHorizontal: 24, paddingBottom: 40 },
  bsDateLabel: { fontSize: 13, fontFamily: Fonts.extraBold, letterSpacing: 1.5, textAlign: 'center', marginVertical: 24 },
  bsSectionContainer: { marginBottom: 32 },
  bsSectionTitleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 16 },
  bsSectionTitleMain: { fontSize: 20, fontFamily: Fonts.extraBold, marginBottom: 16 },
  bsSeeAll: { fontSize: 13, fontFamily: Fonts.bold },
  
  // Flow Grid
  bsFlowGrid: { flexDirection: 'row', justifyContent: 'space-between' },
  bsFlowItem: { alignItems: 'center', gap: 10 },
  bsFlowCircle: { width: width * 0.18, height: width * 0.18, borderRadius: (width * 0.18) / 2, justifyContent: 'center', alignItems: 'center', elevation: 2, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5 },
  bsFlowLabel: { fontSize: 12, fontFamily: Fonts.bold },
  
  // Symptoms Grid
  bsSymptomsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 },
  bsSymptomItem: { width: (width - 48 - 48) / 4, alignItems: 'center', gap: 8 },
  bsSymptomCircle: { width: 56, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center' },
  bsSymptomLabel: { fontSize: 11, fontFamily: Fonts.bold, textAlign: 'center' },
  
  // Moods Grid
  bsMoodsGrid: { flexDirection: 'row', justifyContent: 'space-between' },
  bsMoodItem: { alignItems: 'center', gap: 8 },
  bsMoodCircle: { width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowRadius: 10 },
  bsMoodLabel: { fontSize: 12, fontFamily: Fonts.bold },
  
  // Discharge Row
  bsDischargeRow: { flexDirection: 'row', gap: 10, flexWrap: 'wrap' },
  bsDischargePill: { paddingHorizontal: 20, paddingVertical: 12, borderRadius: 20 },
  bsDischargeText: { fontSize: 14, fontFamily: Fonts.bold },
  
  // Metrics Row
  bsMetricsRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 16 },
  bsMetricBox: { flex: 1, borderRadius: 25, padding: 20, alignItems: 'center' },
  bsMetricHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  bsMetricTitle: { fontSize: 14, fontFamily: Fonts.extraBold },
  bsMetricInput: { fontSize: 32, fontFamily: Fonts.serifBlack, textAlign: 'center', padding: 0 },
  bsMetricUnit: { fontSize: 12, fontFamily: Fonts.bold },
  
  bsSpacer: { height: 40 },
});
