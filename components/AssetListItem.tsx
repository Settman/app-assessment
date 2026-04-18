import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { XendColors, XendRadii } from '@/constants/xend-theme';

type Props = {
  symbol: string;
  name: string;
  balance: string;
  value: string;
  iconBg: string;
  iconLetter: string;
  hidden?: boolean;
};

export function AssetListItem({ 
  symbol, 
  name, 
  balance, 
  value, 
  iconBg, 
  iconLetter,
  hidden = false 
}: Props) {
  return (
    <Pressable style={styles.container}>
      <View style={[styles.icon, { backgroundColor: iconBg }]}>
        <Text style={styles.iconText}>{iconLetter}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.symbol}>{symbol}</Text>
        <Text style={styles.name}>{name}</Text>
      </View>
      <View style={styles.amount}>
        <Text style={styles.balance}>{hidden ? '******' : balance}</Text>
        <Text style={styles.value}>{hidden ? '*****' : value}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={XendColors.textMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    gap: 12,
  },
  icon: {
    width: 44,
    height: 44,
    borderRadius: XendRadii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    color: XendColors.white,
    fontSize: 18,
    fontWeight: '700',
  },
  info: {
    flex: 1,
  },
  symbol: {
    color: XendColors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  name: {
    color: XendColors.textSecondary,
    fontSize: 13,
    marginTop: 2,
  },
  amount: {
    alignItems: 'flex-end',
    marginRight: 8,
  },
  balance: {
    color: XendColors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  value: {
    color: XendColors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
});