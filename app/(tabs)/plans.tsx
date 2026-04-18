import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SavingsPlanCard } from '@/components/SavingsPlanCard';
import { XendColors, XendRadii, XendSpace } from '@/constants/xend-theme';

export default function PlansScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Text style={styles.title}>Plans</Text>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Main Savings Card */}
        <View style={styles.mainCard}>
          <Text style={styles.mainLabel}>SAVINGS PLAN</Text>
          <Text style={styles.mainBalance}>USD 0.00</Text>
        </View>

        {/* Action Cards */}
        <View style={styles.actionCards}>
          <View style={[styles.actionCard, { borderColor: XendColors.orange }]}>
            <View style={[styles.actionIcon, { backgroundColor: 'rgba(245, 130, 32, 0.1)' }]}>
              <MaterialCommunityIcons name="piggy-bank-outline" size={28} color={XendColors.orange} />
            </View>
            <Text style={[styles.actionTitle, { color: XendColors.orange }]}>Create Plan</Text>
            <Text style={styles.actionSubtitle}>Create a new fixed savings plan</Text>
          </View>

          <View style={[styles.actionCard, { borderColor: XendColors.primaryBlue }]}>
            <View style={[styles.actionIcon, { backgroundColor: 'rgba(38, 70, 196, 0.1)' }]}>
              <MaterialCommunityIcons name="calculator-variant" size={28} color={XendColors.primaryBlue} />
            </View>
            <Text style={[styles.actionTitle, { color: XendColors.text }]}>Interest Calculator</Text>
            <Text style={styles.actionSubtitle}>Calculate the interest on your savings</Text>
          </View>
        </View>

        {/* All Savings Plans */}
        <Text style={styles.sectionTitle}>ALL SAVINGS PLANS</Text>
        <View style={styles.plansRow}>
          <SavingsPlanCard type="flexible" balance="$0.00" />
          <SavingsPlanCard type="fixed" balance="$0.00" />
        </View>

        {/* Today's Rate */}
        <View style={styles.rateSection}>
          <Text style={styles.rateTitle}>TODAYS RATE</Text>
          <Text style={styles.rateSubtitle}>This rate is updated daily (Apr 13, 2026 02:43 AM)</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: XendColors.background,
  },
  title: {
    color: XendColors.text,
    fontSize: 32,
    fontWeight: '700',
    marginHorizontal: XendSpace.screenX,
    marginVertical: 16,
  },
  mainCard: {
    backgroundColor: XendColors.primaryBlue,
    borderRadius: 20,
    padding: 20,
    marginHorizontal: XendSpace.screenX,
    marginBottom: 20,
  },
  mainLabel: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1,
    marginBottom: 8,
  },
  mainBalance: {
    color: XendColors.white,
    fontSize: 40,
    fontWeight: '700',
  },
  actionCards: {
    flexDirection: 'row',
    gap: 12,
    marginHorizontal: XendSpace.screenX,
    marginBottom: 24,
  },
  actionCard: {
    flex: 1,
    backgroundColor: XendColors.card,
    borderRadius: XendRadii.lg,
    padding: 16,
    borderWidth: 1,
    gap: 8,
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  actionSubtitle: {
    color: XendColors.textSecondary,
    fontSize: 13,
    lineHeight: 18,
  },
  sectionTitle: {
    color: XendColors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.5,
    marginHorizontal: XendSpace.screenX,
    marginBottom: 12,
  },
  plansRow: {
    flexDirection: 'row',
    gap: 12,
    marginHorizontal: XendSpace.screenX,
    marginBottom: 24,
  },
  rateSection: {
    marginHorizontal: XendSpace.screenX,
    marginTop: 8,
  },
  rateTitle: {
    color: XendColors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  rateSubtitle: {
    color: XendColors.textMuted,
    fontSize: 13,
  },
});