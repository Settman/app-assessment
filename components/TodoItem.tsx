import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { XendColors, XendRadii } from '@/constants/xend-theme';

type Props = {
  label: string;
  checked?: boolean;
  onPress?: () => void;
};

export function TodoItem({ label, checked = false, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={styles.container}>
      <View style={[styles.checkbox, checked && styles.checked]}>
        {checked && <Ionicons name="checkmark" size={16} color={XendColors.white} />}
      </View>
      <Text style={[styles.label, checked && styles.labelChecked]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: XendColors.backgroundElevated,
    borderRadius: XendRadii.md,
    padding: 16,
    marginHorizontal: 20,
    marginBottom: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: XendColors.primaryBlue,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checked: {
    backgroundColor: XendColors.primaryBlue,
  },
  label: {
    color: XendColors.text,
    fontSize: 16,
    fontWeight: '500',
    flex: 1,
  },
  labelChecked: {
    textDecorationLine: 'line-through',
    color: XendColors.textSecondary,
  },
});