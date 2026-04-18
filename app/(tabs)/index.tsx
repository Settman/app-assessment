import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PortfolioCard } from '@/components/PortfolioCard';
import { QuickActionButton } from '@/components/QuickActionButton';
import { SupportChatButton } from '@/components/SupportChatButton';
import { TodoItem } from '@/components/TodoItem';
import { XendColors, XendSpace } from '@/constants/xend-theme';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={24} color={XendColors.textMuted} />
          </View>
          <View>
            <Text style={styles.greeting}>Hi, @winner_kachi</Text>
            <Text style={styles.subGreeting}>Start saving now</Text>
          </View>
        </View>
        <SupportChatButton onPress={() => {}} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Portfolio Card with Savings Sub-card */}
        <PortfolioCard balance="20,450,120.00" currency="₦" />
        
        <View style={styles.savingsCard}>
          <View style={styles.savingsLeft}>
            <View style={styles.savingsIcon}>
              <Ionicons name="leaf-outline" size={24} color={XendColors.primaryBlue} />
            </View>
            <View>
              <Text style={styles.savingsLabel}>Total Savings</Text>
              <Text style={styles.savingsAmount}>₦ 890,000.00</Text>
            </View>
          </View>
          <View style={styles.plansButton}>
            <Text style={styles.plansText}>Plans</Text>
            <Ionicons name="chevron-forward" size={16} color={XendColors.primaryBlue} />
          </View>
        </View>

        {/* Quick Actions */}
        <Text style={styles.sectionTitle}>QUICK ACTIONS</Text>
        <View style={styles.actionsGrid}>
          <QuickActionButton
            icon={<Ionicons name="business-outline" size={24} color={XendColors.primaryBlue} />}
            label="To Bank"
            onPress={() => {}}
            badge="new"
          />
          <QuickActionButton
            icon={<Ionicons name="download-outline" size={24} color={XendColors.primaryBlue} />}
            label="Withdraw"
            onPress={() => {}}
          />
          <QuickActionButton
            icon={<Ionicons name="wallet-outline" size={24} color={XendColors.primaryBlue} />}
            label="Save"
            onPress={() => {}}
          />
          <QuickActionButton
            icon={<Ionicons name="trending-up-outline" size={24} color={XendColors.primaryBlue} />}
            label="Invest"
            onPress={() => {}}
          />
          <QuickActionButton
            icon={<Ionicons name="stats-chart-outline" size={24} color={XendColors.primaryBlue} />}
            label="High Yield"
            onPress={() => {}}
            badge="hot"
          />
          <QuickActionButton
            icon={<Ionicons name="swap-vertical-outline" size={24} color={XendColors.primaryBlue} />}
            label="Swap"
            onPress={() => {}}
          />
        </View>

        {/* To Do List */}
        <Text style={styles.sectionTitle}>TO DO</Text>
        <TodoItem label="Update your profile." />
        <TodoItem label="Verify your Phone Number" />
        <TodoItem label="Complete KYC" />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: XendColors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: XendSpace.screenX,
    paddingVertical: 12,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: XendColors.backgroundElevated,
    borderWidth: 2,
    borderColor: XendColors.primaryBlue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  greeting: {
    color: XendColors.text,
    fontSize: 18,
    fontWeight: '700',
  },
  subGreeting: {
    color: XendColors.textSecondary,
    fontSize: 14,
  },
  savingsCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: XendColors.iconBg,
    marginHorizontal: XendSpace.screenX,
    marginTop: -20,
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  savingsLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  savingsIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(38, 70, 196, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  savingsLabel: {
    color: XendColors.primaryBlue,
    fontSize: 14,
    fontWeight: '600',
  },
  savingsAmount: {
    color: XendColors.primaryBlue,
    fontSize: 20,
    fontWeight: '700',
  },
  plansButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: XendColors.primaryBlue,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    gap: 4,
  },
  plansText: {
    color: XendColors.primaryBlue,
    fontSize: 14,
    fontWeight: '600',
  },
  sectionTitle: {
    color: XendColors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.5,
    marginHorizontal: XendSpace.screenX,
    marginBottom: 16,
    marginTop: 8,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: XendSpace.screenX,
    gap: 16,
    marginBottom: 24,
  },
});