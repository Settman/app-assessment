import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { XendColors, XendRadii } from '@/constants/xend-theme';

type Props = {
  type: 'flexible' | 'fixed';
  balance: string;
};

export function SavingsPlanCard({ type, balance }: Props) {
  const isFlexible = type === 'flexible';
  
  return (
    <View style={styles.card}>
      <Text style={styles.label}>
        {isFlexible ? 'FLEXIBLE SAVINGS' : 'FIXED SAVINGS'}
      </Text>
      <Text style={styles.balance}>{balance}</Text>
      <Pressable style={styles.action}>
        <View style={styles.iconCircle}>
          <Ionicons 
            name={isFlexible ? 'add' : 'list'} 
            size={20} 
            color={XendColors.white} 
          />
        </View>
        <Text style={styles.actionText}>
          {isFlexible ? 'ADD FUNDS' : 'VIEW ALL PLANS'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: XendColors.card,
    borderRadius: XendRadii.lg,
    padding: 20,
    flex: 1,
    gap: 12,
  },
  label: {
    color: XendColors.textSecondary,
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  balance: {
    color: XendColors.white,
    fontSize: 28,
    fontWeight: '700',
  },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  iconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: XendColors.primaryBlue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionText: {
    color: XendColors.white,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});