import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { XendColors, XendRadii } from '@/constants/xend-theme';

type Props = {
  balance: string;
  currency: string;
  showHistory?: boolean;
};

export function PortfolioCard({ balance, currency, showHistory = true }: Props) {
  const [hidden, setHidden] = useState(false);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.label}>PORTFOLIO BALANCE</Text>
        <View style={styles.headerRight}>
          <Pressable onPress={() => setHidden(!hidden)}>
            <Ionicons 
              name={hidden ? 'eye-off-outline' : 'eye-outline'} 
              size={20} 
              color={XendColors.white} 
            />
          </Pressable>
          {showHistory && (
            <Pressable style={styles.historyBtn}>
              <Text style={styles.historyText}>Transaction History</Text>
              <Ionicons name="chevron-forward" size={16} color={XendColors.white} />
            </Pressable>
          )}
        </View>
      </View>
      
      <Text style={styles.balance}>
        {hidden ? '**********' : `${currency} ${balance}`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: XendColors.primaryBlue,
    borderRadius: XendRadii.lg,
    padding: 20,
    marginHorizontal: 20,
    marginTop: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  label: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  historyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  historyText: {
    color: XendColors.white,
    fontSize: 13,
    fontWeight: '500',
  },
  balance: {
    color: XendColors.white,
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
});