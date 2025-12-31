import React, { useState } from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInUp } from 'react-native-reanimated';

const FLOW_OPTIONS = ['Spotting', 'Light', 'Medium', 'Heavy'];
const SYMPTOMS = [
  'Cramps', 'Headache', 'Bloating', 'Tender Breasts',
  'Acne', 'Backache', 'Nausea', 'Fatigue', 'Mood Swings', 'Insomnia'
];
const MOODS = [
  { emoji: '😊', label: 'Happy' },
  { emoji: '😌', label: 'Calm' },
  { emoji: '😔', label: 'Sad' },
  { emoji: '😰', label: 'Anxious' }
];
const DISCHARGE = ['None', 'Sticky', 'Creamy', 'Egg White'];

export default function LogSymptomsModal() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  const [flow, setFlow] = useState('Spotting');
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>(['Cramps']);
  const [mood, setMood] = useState('Calm');
  const [discharge, setDischarge] = useState('Sticky');
  const [sleep, setSleep] = useState('0');
  const [note, setNote] = useState('');

  const toggleSymptom = (s: string) => {
    setSelectedSymptoms(prev => 
      prev.includes(s) ? prev.filter(i => i !== s) : [...prev, s]
    );
  };

  return (
    <ThemedView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.closeBtn}>
          <IconSymbol name="chevron.right" size={24} color="#1E1E2D" style={{ transform: [{ rotate: '180deg' }] }} />
        </TouchableOpacity>
        <ThemedText style={styles.headerTitle}>Log Symptoms</ThemedText>
        <TouchableOpacity onPress={() => router.back()}>
          <LinearGradient
            colors={['#9075D8', '#4AB9E6']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.saveBtn}
          >
            <View style={styles.saveBtnContent}>
              <IconSymbol name="heart.fill" size={16} color="#FFF" />
              <ThemedText style={styles.saveBtnText}>Save</ThemedText>
            </View>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <ThemedText style={styles.dateLabel}>MONDAY, DECEMBER 29TH</ThemedText>

        {/* Menstruation Section */}
        <Animated.View entering={FadeInUp.delay(100)} style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View style={[styles.iconBg, { backgroundColor: '#FFEAF1' }]}>
              <IconSymbol name="heart.fill" size={18} color="#FF4D8D" />
            </View>
            <ThemedText style={styles.sectionTitle}>Menstruation</ThemedText>
          </View>
          <View style={styles.optionsGrid}>
            {FLOW_OPTIONS.map((opt) => (
              <TouchableOpacity
                key={opt}
                onPress={() => setFlow(opt)}
                style={[
                  styles.optionItem,
                  flow === opt ? { backgroundColor: '#4AB9E6', borderColor: '#4AB9E6' } : styles.optionInactive
                ]}
              >
                <View style={[styles.radio, flow === opt && styles.radioActive]}>
                  {flow === opt && <View style={styles.radioInner} />}
                </View>
                <ThemedText style={[styles.optionText, flow === opt && { color: '#FFF' }]}>{opt}</ThemedText>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* Symptoms Section */}
        <Animated.View entering={FadeInUp.delay(200)} style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View style={[styles.iconBg, { backgroundColor: '#F0F0FF' }]}>
              <IconSymbol name="house.fill" size={18} color="#9075D8" />
            </View>
            <ThemedText style={styles.sectionTitle}>Symptoms</ThemedText>
          </View>
          <View style={styles.pillsGrid}>
            {SYMPTOMS.map((s) => (
              <TouchableOpacity
                key={s}
                onPress={() => toggleSymptom(s)}
                style={[
                  styles.pill,
                  selectedSymptoms.includes(s) ? { backgroundColor: '#9075D8' } : styles.pillInactive
                ]}
              >
                <ThemedText style={[styles.pillText, selectedSymptoms.includes(s) && { color: '#FFF' }]}>{s}</ThemedText>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* Mood Section */}
        <Animated.View entering={FadeInUp.delay(300)} style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View style={[styles.iconBg, { backgroundColor: '#F3E5F5' }]}>
              <ThemedText style={{ fontSize: 18 }}>😊</ThemedText>
            </View>
            <ThemedText style={styles.sectionTitle}>Mood</ThemedText>
          </View>
          <View style={styles.moodsRow}>
            {MOODS.map((m) => (
              <TouchableOpacity
                key={m.label}
                onPress={() => setMood(m.label)}
                style={[styles.moodItem, mood === m.label && styles.moodSelected]}
              >
                <ThemedText style={styles.moodEmoji}>{m.emoji}</ThemedText>
                <ThemedText style={[styles.moodLabel, mood === m.label && { color: '#9075D8', fontWeight: '800' }]}>{m.label}</ThemedText>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* Discharge Section */}
        <Animated.View entering={FadeInUp.delay(400)} style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View style={[styles.iconBg, { backgroundColor: '#E3F4FD' }]}>
              <View style={[styles.radioActive, { width: 12, height: 12 }]} />
            </View>
            <ThemedText style={styles.sectionTitle}>Discharge</ThemedText>
          </View>
          <View style={styles.optionsGrid}>
            {DISCHARGE.map((d) => (
              <TouchableOpacity
                key={d}
                onPress={() => setDischarge(d)}
                style={[
                  styles.optionSmall,
                  discharge === d ? { backgroundColor: '#4AB9E6' } : styles.pillInactive
                ]}
              >
                <ThemedText style={[styles.pillText, discharge === d && { color: '#FFF' }]}>{d}</ThemedText>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* Sleep Section */}
        <Animated.View entering={FadeInUp.delay(500)} style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View style={[styles.iconBg, { backgroundColor: '#F8F8F8' }]}>
              <ThemedText style={{ fontSize: 18 }}>🌙</ThemedText>
            </View>
            <ThemedText style={styles.sectionTitle}>Sleep (hours)</ThemedText>
          </View>
          <TextInput
            style={styles.sleepInput}
            value={sleep}
            onChangeText={setSleep}
            keyboardType="numeric"
            placeholder="0"
          />
        </Animated.View>

        {/* Notes Section */}
        <Animated.View entering={FadeInUp.delay(600)} style={styles.sectionCard}>
          <ThemedText style={styles.sectionTitle}>Notes</ThemedText>
          <TextInput
            style={styles.noteInput}
            value={note}
            onChangeText={setNote}
            placeholder="Add a note..."
            multiline
            numberOfLines={4}
          />
        </Animated.View>

        <View style={styles.spacer} />
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F8FC',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
    backgroundColor: '#FFF',
  },
  closeBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F8F8F8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1E1E2D',
  },
  saveBtn: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  saveBtnContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    gap: 8,
  },
  saveBtnText: {
    color: '#FFF',
    fontWeight: '800',
    fontSize: 16,
  },
  scrollContent: {
    padding: 20,
  },
  dateLabel: {
    fontSize: 14,
    fontWeight: '800',
    color: '#8E8E93',
    letterSpacing: 1.5,
    textAlign: 'center',
    marginBottom: 30,
    marginTop: 10,
  },
  sectionCard: {
    backgroundColor: '#FFF',
    borderRadius: 25,
    padding: 20,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
  },
  iconBg: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1E1E2D',
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  optionItem: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    gap: 12,
  },
  optionInactive: {
    borderColor: '#F2F2F7',
    backgroundColor: 'transparent',
  },
  optionText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E1E2D',
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#4AB9E6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioActive: {
    backgroundColor: '#4AB9E6',
    borderColor: '#FFF',
  },
  radioInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFF',
  },
  pillsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  pill: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 15,
  },
  pillInactive: {
    backgroundColor: '#F8F8FC',
  },
  pillText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E1E2D',
  },
  moodsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },
  moodItem: {
    alignItems: 'center',
    gap: 8,
    padding: 10,
    borderRadius: 20,
  },
  moodSelected: {
    backgroundColor: '#FFF',
    elevation: 4,
    shadowColor: '#9075D8',
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  moodEmoji: {
    fontSize: 32,
  },
  moodLabel: {
    fontSize: 12,
    color: '#8E8E93',
    fontWeight: '600',
  },
  optionSmall: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 15,
    minWidth: 80,
    alignItems: 'center',
  },
  sleepInput: {
    backgroundColor: '#F8F8FC',
    borderRadius: 20,
    padding: 20,
    fontSize: 16,
    fontWeight: '700',
    color: '#1E1E2D',
  },
  noteInput: {
    backgroundColor: '#F8F8FC',
    borderRadius: 20,
    padding: 20,
    fontSize: 15,
    color: '#1E1E2D',
    minHeight: 120,
    textAlignVertical: 'top',
    marginTop: 15,
  },
  spacer: {
    height: 40,
  },
});
