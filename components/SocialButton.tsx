import * as Haptics from 'expo-haptics';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { XendColors, XendRadii } from '@/constants/xend-theme';

type Props = {
  icon: React.ReactNode;
  label: string;
  onPress: () => void;
  variant?: 'filled' | 'outline';
};

export function SocialButton({ icon, label, onPress, variant = 'outline' }: Props) {
  const isOutline = variant === 'outline';
  
  return (
    <Pressable
      onPress={() => {
        if (process.env.EXPO_OS === 'ios') {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        }
        onPress();
      }}
      style={[styles.button, isOutline ? styles.outline : styles.filled]}>
      <View style={styles.row}>
        {icon}
        <Text style={[styles.label, isOutline ? styles.labelOutline : styles.labelFilled]}>
          {label}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 56,
    borderRadius: XendRadii.pill,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 24,
    marginBottom: 12,
  },
  filled: {
    backgroundColor: XendColors.primaryBlue,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: XendColors.primaryBlue,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
  },
  labelFilled: {
    color: XendColors.white,
  },
  labelOutline: {
    color: XendColors.white,
  },
});