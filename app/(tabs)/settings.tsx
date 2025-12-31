import React, { useState } from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors, Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useTheme } from '@/context/theme-context';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeIn } from 'react-native-reanimated';

export default function SettingsScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];
  const { toggleTheme } = useTheme();

  const [notifications, setNotifications] = useState(true);
  const [anonymous, setAnonymous] = useState(false);

  const [cycleLength, setCycleLength] = useState(27);
  const [periodLength, setPeriodLength] = useState(6);

  return (
    <ThemedView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <ThemedText style={[styles.title, { color: theme.text }]}>Settings</ThemedText>

        {/* Profile Card */}
        <LinearGradient
          colors={['#7B4DFF', '#8E2DE2']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.profileCard}
        >
          <View style={styles.profileInfo}>
            <View style={styles.avatarContainer}>
              <IconSymbol name="person.2.fill" size={32} color="#7B4DFF" />
            </View>
            <View>
              <ThemedText style={styles.profileName}>My Cycle</ThemedText>
              <ThemedText style={styles.profileStatus}>Premium Member</ThemedText>
            </View>
          </View>
          <TouchableOpacity style={styles.editButton}>
            <ThemedText style={styles.editButtonText}>Edit</ThemedText>
          </TouchableOpacity>
        </LinearGradient>

        {/* Cycle Configuration */}
        <ThemedText style={[styles.sectionHeader, { color: theme.subtext }]}>CYCLE CONFIGURATION</ThemedText>
        <View style={[styles.configGroup, { backgroundColor: theme.card }]}>
          <View style={styles.configItem}>
            <View>
              <ThemedText style={[styles.configTitle, { color: theme.text }]}>Cycle Length</ThemedText>
              <ThemedText style={[styles.configSubtitle, { color: theme.subtext }]}>Days between periods</ThemedText>
            </View>
            <View style={[styles.counterContainer, { backgroundColor: theme.background }]}>
              <TouchableOpacity onPress={() => setCycleLength(prev => Math.max(20, prev - 1))} style={[styles.counterBtn, { backgroundColor: theme.card }]}>
                <ThemedText style={styles.counterBtnText}>-</ThemedText>
              </TouchableOpacity>
              <ThemedText style={[styles.counterValue, { color: theme.text }]}>{cycleLength}</ThemedText>
              <TouchableOpacity onPress={() => setCycleLength(prev => prev + 1)} style={[styles.counterBtn, { backgroundColor: theme.card }]}>
                <ThemedText style={styles.counterBtnText}>+</ThemedText>
              </TouchableOpacity>
            </View>
          </View>

          <View style={[styles.configItem, { borderTopWidth: 1, borderTopColor: theme.border }]}>
            <View>
              <ThemedText style={[styles.configTitle, { color: theme.text }]}>Period Length</ThemedText>
              <ThemedText style={[styles.configSubtitle, { color: theme.subtext }]}>Days of bleeding</ThemedText>
            </View>
            <View style={[styles.counterContainer, { backgroundColor: theme.background }]}>
              <TouchableOpacity onPress={() => setPeriodLength(prev => Math.max(1, prev - 1))} style={[styles.counterBtn, { backgroundColor: theme.card }]}>
                <ThemedText style={styles.counterBtnText}>-</ThemedText>
              </TouchableOpacity>
              <ThemedText style={[styles.counterValue, { color: theme.text }]}>{periodLength}</ThemedText>
              <TouchableOpacity onPress={() => setPeriodLength(prev => prev + 1)} style={[styles.counterBtn, { backgroundColor: theme.card }]}>
                <ThemedText style={styles.counterBtnText}>+</ThemedText>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* App Preferences */}
        <ThemedText style={[styles.sectionHeader, { color: theme.subtext }]}>APP PREFERENCES</ThemedText>
        <View style={[styles.configGroup, { backgroundColor: theme.card }]}>
          <TouchableOpacity 
            activeOpacity={0.7}
            onPress={() => setNotifications(!notifications)}
            style={styles.prefItem}
          >
            <View style={styles.prefLeft}>
              <View style={[styles.iconBg, { backgroundColor: '#FFF0F5' }]}>
                <IconSymbol name="bell.fill" size={20} color="#FF4D8D" />
              </View>
              <ThemedText style={[styles.prefTitle, { color: theme.text }]}>Notifications</ThemedText>
            </View>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: theme.border, true: '#7B4DFF' }}
              thumbColor="#FFF"
            />
          </TouchableOpacity>

          <TouchableOpacity 
            activeOpacity={0.7}
            onPress={() => setAnonymous(!anonymous)}
            style={[styles.prefItem, { borderTopWidth: 1, borderTopColor: theme.border }]}
          >
            <View style={styles.prefLeft}>
              <View style={[styles.iconBg, { backgroundColor: '#F0F0FF' }]}>
                <IconSymbol name="shield.fill" size={20} color="#9075D8" />
              </View>
              <ThemedText style={[styles.prefTitle, { color: theme.text }]}>Anonymous Mode</ThemedText>
            </View>
            <Switch
              value={anonymous}
              onValueChange={setAnonymous}
              trackColor={{ false: theme.border, true: '#7B4DFF' }}
              thumbColor="#FFF"
            />
          </TouchableOpacity>

          <TouchableOpacity 
            activeOpacity={0.7}
            onPress={toggleTheme}
            style={[styles.prefItem, { borderTopWidth: 1, borderTopColor: theme.border }]}
          >
            <View style={styles.prefLeft}>
              <View style={[styles.iconBg, { backgroundColor: '#E8E8E8' }]}>
                <IconSymbol name="moon.fill" size={20} color={colorScheme === 'dark' ? '#FFF' : '#333'} />
              </View>
              <ThemedText style={[styles.prefTitle, { color: theme.text }]}>Dark Mode</ThemedText>
            </View>
            <Switch
              value={colorScheme === 'dark'}
              onValueChange={toggleTheme}
              trackColor={{ false: theme.border, true: '#7B4DFF' }}
              thumbColor="#FFF"
            />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.prefItem, { borderTopWidth: 1, borderTopColor: theme.border }]}>
            <View style={styles.prefLeft}>
              <View style={[styles.iconBg, { backgroundColor: '#E3F4FD' }]}>
                <IconSymbol name="heart.fill" size={20} color="#4AB9E6" />
              </View>
              <ThemedText style={[styles.prefTitle, { color: theme.text }]}>Partner Mode</ThemedText>
            </View>
            <View style={styles.prefRight}>
              <ThemedText style={[styles.viewText, { color: theme.subtext }]}>View</ThemedText>
              <IconSymbol name="chevron.right" size={16} color={theme.icon} />
            </View>
          </TouchableOpacity>
        </View>

        {/* Support */}
        <ThemedText style={[styles.sectionHeader, { color: theme.subtext }]}>SUPPORT</ThemedText>
        <View style={[styles.configGroup, { backgroundColor: theme.card }]}>
          <TouchableOpacity style={styles.prefItem}>
            <View style={styles.prefLeft}>
              <View style={[styles.iconBg, { backgroundColor: '#FFF9E6' }]}>
                <IconSymbol name="questionmark.circle.fill" size={20} color="#FFCC00" />
              </View>
              <ThemedText style={[styles.prefTitle, { color: theme.text }]}>Help Center</ThemedText>
            </View>
            <IconSymbol name="chevron.right" size={16} color={theme.icon} />
          </TouchableOpacity>
        </View>

        {/* Data */}
        <ThemedText style={[styles.sectionHeader, { color: theme.subtext }]}>DATA</ThemedText>
        <View style={[styles.configGroup, { backgroundColor: theme.card }]}>
          <TouchableOpacity style={styles.prefItem}>
            <View style={styles.prefLeft}>
              <View style={[styles.iconBg, { backgroundColor: '#FFF0F0' }]}>
                <IconSymbol name="trash.fill" size={20} color="#FF3B30" />
              </View>
              <ThemedText style={[styles.prefTitle, { color: '#FF3B30' }]}>Wipe All Data</ThemedText>
            </View>
            <IconSymbol name="chevron.right" size={16} color={theme.icon} />
          </TouchableOpacity>
        </View>

        <View style={styles.versionContainer}>
          <ThemedText style={[styles.versionText, { color: theme.icon }]}>Flowy Period Tracker v1.0.0</ThemedText>
        </View>
        <View style={styles.spacer} />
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
  title: {
    fontSize: 34,
    fontFamily: Fonts.serifBlack,
    marginBottom: 24,
  },
  profileCard: {
    borderRadius: 30,
    padding: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
    elevation: 4,
    shadowColor: '#7B4DFF',
    shadowOpacity: 0.2,
    shadowRadius: 15,
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  avatarContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileName: {
    color: '#FFF',
    fontSize: 20,
    fontFamily: Fonts.extraBold,
  },
  profileStatus: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
    fontFamily: Fonts.bold,
    marginTop: 2,
  },
  editButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  editButtonText: {
    color: '#FFF',
    fontFamily: Fonts.bold,
    fontSize: 14,
  },
  sectionHeader: {
    fontSize: 13,
    fontFamily: Fonts.extraBold,
    letterSpacing: 1.5,
    marginBottom: 16,
    marginLeft: 4,
  },
  configGroup: {
    borderRadius: 25,
    marginBottom: 30,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    overflow: 'hidden',
  },
  configItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
  },
  configTitle: {
    fontSize: 18,
    fontFamily: Fonts.extraBold,
  },
  configSubtitle: {
    fontSize: 12,
    fontFamily: Fonts.bold,
    marginTop: 2,
  },
  counterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 15,
    padding: 4,
  },
  counterBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.05,
  },
  counterBtnText: {
    fontSize: 20,
    fontFamily: Fonts.bold,
    color: '#7B4DFF',
  },
  counterValue: {
    fontSize: 18,
    fontFamily: Fonts.extraBold,
    marginHorizontal: 16,
    minWidth: 24,
    textAlign: 'center',
  },
  prefItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  prefLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  prefRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconBg: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  prefTitle: {
    fontSize: 16,
    fontFamily: Fonts.bold,
  },
  viewText: {
    fontSize: 14,
    fontFamily: Fonts.bold,
  },
  versionContainer: {
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  versionText: {
    fontSize: 12,
    fontFamily: Fonts.bold,
  },
  spacer: {
    height: 20,
  },
});
