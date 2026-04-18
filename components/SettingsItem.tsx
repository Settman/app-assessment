import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';

import { XendColors, XendRadii } from '@/constants/xend-theme';

type Props = {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
  onPress?: () => void;
  showToggle?: boolean;
  value?: boolean;
  onValueChange?: (val: boolean) => void;
};

export function SettingsItem({ 
  icon, 
  title, 
  subtitle, 
  onPress,
  showToggle,
  value,
  onValueChange 
}: Props) {
  const content = (
    <>
      <View style={styles.iconBox}>
        <Ionicons name={icon} size={22} color={XendColors.primaryBlue} />
      </View>
      <View style={styles.text}>
        <Text style={styles.title}>{title}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
      {showToggle ? (
        <Switch
          value={value}
          onValueChange={onValueChange}
          trackColor={{ false: '#3A3A3C', true: XendColors.primaryBlue }}
          thumbColor={XendColors.white}
        />
      ) : (
        <Ionicons name="chevron-forward" size={20} color={XendColors.textMuted} />
      )}
    </>
  );

  if (showToggle) {
    return (
      <View style={styles.container}>
        {content}
      </View>
    );
  }

  return (
    <Pressable onPress={onPress} style={styles.container}>
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: XendColors.card,
    padding: 16,
    gap: 12,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: XendRadii.md,
    backgroundColor: 'rgba(38, 70, 196, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    flex: 1,
  },
  title: {
    color: XendColors.text,
    fontSize: 16,
    fontWeight: '600',
  },
  subtitle: {
    color: XendColors.textSecondary,
    fontSize: 13,
    marginTop: 2,
  },
});