import * as Haptics from 'expo-haptics';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { XendColors, XendRadii } from '@/constants/xend-theme';

type Props = {
  icon: React.ReactNode;
  label: string;
  onPress: () => void;
  badge?: 'new' | 'hot';
};

export function QuickActionButton({ icon, label, onPress, badge }: Props) {
  return (
    <Pressable 
      onPress={() => {
        if (process.env.EXPO_OS === 'ios') {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }
        onPress();
      }}
      style={styles.container}>
      <View style={styles.iconBox}>
        {icon}
        {badge === 'new' && (
          <View style={[styles.badge, { backgroundColor: '#EF4444' }]}>
            <Text style={styles.badgeText}>NEW</Text>
          </View>
        )}
        {badge === 'hot' && (
          <View style={[styles.badge, { backgroundColor: '#EF4444' }]}>
            <Text style={styles.badgeText}>🔥</Text>
          </View>
        )}
      </View>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: 8,
    flex: 1,
    minWidth: 80,
  },
  iconBox: {
    width: 56,
    height: 56,
    borderRadius: XendRadii.md,
    backgroundColor: XendColors.backgroundElevated,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  badgeText: {
    color: XendColors.white,
    fontSize: 8,
    fontWeight: '700',
  },
  label: {
    color: XendColors.textSecondary,
    fontSize: 12,
    fontWeight: '500',
  },
});