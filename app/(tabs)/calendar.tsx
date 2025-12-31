import React, { useState } from 'react';
import { StyleSheet, View, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors, Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import Animated, { FadeIn } from 'react-native-reanimated';

const { width } = Dimensions.get('window');
const COLUMN_WIDTH = width / 7;

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

interface DayData {
  day: number | string;
  type: 'prev' | 'current' | 'next';
  isPeriod?: boolean;
  isSelected?: boolean;
  icon?: 'leaf' | 'drop';
  cycleDay?: number;
}

const CALENDAR_DATA: DayData[] = [
  { day: 28, type: 'prev' }, { day: 29, type: 'prev' }, { day: 30, type: 'prev' }, { day: 31, type: 'prev' }, { day: 1, type: 'current' }, { day: 2, type: 'current' }, { day: 3, type: 'current' },
  { day: 4, type: 'current' }, { day: 5, type: 'current', icon: 'leaf' }, { day: 6, type: 'current', icon: 'leaf' }, { day: 7, type: 'current', icon: 'leaf' }, { day: 8, type: 'current', icon: 'leaf' }, { day: 9, type: 'current', icon: 'drop' }, { day: 10, type: 'current', icon: 'leaf' },
  { day: 11, type: 'current' }, { day: 12, type: 'current' }, { day: 13, type: 'current' }, { day: 14, type: 'current' }, { day: 15, type: 'current' }, { day: 16, type: 'current', isPeriod: true }, { day: 17, type: 'current', isPeriod: true },
  { day: 18, type: 'current', isPeriod: true }, { day: 19, type: 'current', isPeriod: true }, { day: 20, type: 'current' }, { day: 21, type: 'current' }, { day: 22, type: 'current' }, { day: 23, type: 'current' }, { day: 24, type: 'current' },
  { day: 25, type: 'current' }, { day: 26, type: 'current', icon: 'leaf' }, { day: 27, type: 'current', icon: 'leaf' }, { day: 28, type: 'current', icon: 'leaf' }, { day: 29, type: 'current', icon: 'leaf' }, { day: 30, type: 'current', icon: 'drop', isSelected: true, cycleDay: 15 }, { day: 31, type: 'current', icon: 'leaf' },
];

export default function CalendarScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];
  const [selectedDay, setSelectedDay] = useState<DayData>(CALENDAR_DATA.find(d => d.isSelected) || CALENDAR_DATA[0]);

  const renderDay = (item: DayData, index: number) => {
    const isCurrentMonth = item.type === 'current';
    const isToday = item.isSelected;
    
    return (
      <TouchableOpacity 
        key={index} 
        style={[
          styles.dayCell,
          item.isPeriod && styles.periodDay,
          item.isSelected && styles.selectedDay,
        ]}
        onPress={() => isCurrentMonth && setSelectedDay(item)}
      >
        <ThemedText style={[
          styles.dayNumber,
          !isCurrentMonth && styles.prevMonthText,
          (item.isPeriod || item.isSelected) && styles.activeDayText
        ]}>
          {item.day}
        </ThemedText>
        <View style={styles.iconContainer}>
          {item.icon === 'leaf' && <IconSymbol name="leaf.fill" size={12} color="#4CAF50" />}
          {item.icon === 'drop' && <IconSymbol name="flame.fill" size={12} color="#FF4D8D" />}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <ThemedView style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={[styles.arrowButton, { backgroundColor: theme.card }]}>
          <IconSymbol name="chevron.right" size={18} color={theme.text} style={{ transform: [{ rotate: '180deg' }] }} />
        </TouchableOpacity>
        <ThemedText style={[styles.monthTitle, { color: theme.text }]}>December 2025</ThemedText>
        <TouchableOpacity style={[styles.arrowButton, { backgroundColor: theme.card }]}>
          <IconSymbol name="chevron.right" size={18} color={theme.text} />
        </TouchableOpacity>
      </View>

      {/* Weekdays */}
      <View style={[styles.weekdaysRow, { borderBottomColor: theme.border }]}>
        {WEEKDAYS.map((wd) => (
          <ThemedText key={wd} style={[styles.weekdayText, { color: theme.subtext }]}>{wd}</ThemedText>
        ))}
      </View>

      {/* Grid */}
      <Animated.View entering={FadeIn.duration(600)} style={styles.grid}>
        {CALENDAR_DATA.map(renderDay)}
      </Animated.View>

      {/* Info Section */}
      <View style={[styles.infoSection, { borderTopColor: theme.border }]}>
        <View style={styles.infoTopRow}>
          <View>
            <ThemedText style={[styles.selectedDateText, { color: theme.text }]}>Aug {selectedDay.day}</ThemedText>
            <ThemedText style={[styles.cycleDayText, { color: theme.subtext }]}>
              Cycle Day {selectedDay.cycleDay || 15} - Ovulation Phase
            </ThemedText>
          </View>
          <TouchableOpacity style={[styles.editButton, { borderColor: theme.border }]}>
            <IconSymbol name="heart.fill" size={14} color="#FF4D8D" />
            <ThemedText style={[styles.editButtonText, { color: theme.text }]}>Edit</ThemedText>
          </TouchableOpacity>
        </View>

        <View style={styles.chanceRow}>
          <View style={[styles.chanceBadge, { backgroundColor: '#FF4D8D' }]}>
            <ThemedText style={styles.chanceBadgeText}>High</ThemedText>
          </View>
          <ThemedText style={[styles.chanceDescription, { color: theme.text }]}>- Chance of getting pregnant</ThemedText>
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  monthTitle: {
    fontSize: 22,
    fontFamily: Fonts.serifBlack,
  },
  arrowButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  weekdaysRow: {
    flexDirection: 'row',
    paddingHorizontal: 5,
    marginBottom: 10,
    borderBottomWidth: 1,
    paddingBottom: 10,
  },
  weekdayText: {
    flex: 1,
    textAlign: 'center',
    fontSize: 14,
    fontFamily: Fonts.bold,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 5,
  },
  dayCell: {
    width: width / 7 - 1.5,
    height: 70,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0.25,
    borderColor: 'rgba(128, 128, 128, 0.1)',
  },
  dayNumber: {
    fontSize: 18,
    fontFamily: Fonts.bold,
  },
  prevMonthText: {
    color: '#D1D1D6',
    opacity: 0.5,
  },
  activeDayText: {
    color: '#FFF',
  },
  periodDay: {
    backgroundColor: '#FF4D8D',
    borderColor: '#FF4D8D',
  },
  selectedDay: {
    backgroundColor: '#FFA500',
    borderColor: '#FFA500',
  },
  iconContainer: {
    height: 15,
    marginTop: 4,
    justifyContent: 'center',
  },
  infoSection: {
    padding: 25,
    borderTopWidth: 1,
    flex: 1,
  },
  infoTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  selectedDateText: {
    fontSize: 24,
    fontFamily: Fonts.serifBlack,
  },
  cycleDayText: {
    fontSize: 14,
    fontFamily: Fonts.medium,
    marginTop: 4,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    gap: 6,
  },
  editButtonText: {
    fontSize: 14,
    fontFamily: Fonts.bold,
  },
  chanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  chanceBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  chanceBadgeText: {
    color: '#FFF',
    fontSize: 14,
    fontFamily: Fonts.extraBold,
  },
  chanceDescription: {
    fontSize: 16,
    marginLeft: 8,
    fontFamily: Fonts.bold,
  },
});
