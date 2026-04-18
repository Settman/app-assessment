import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { XendColors } from '@/constants/xend-theme';

export default function ReferralScreen() {
  const insets = useSafeAreaInsets();
  
  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Text style={styles.title}>Referral</Text>
      <Text style={styles.subtitle}>Refer friends and earn rewards!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: XendColors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: XendColors.text,
    fontSize: 24,
    fontWeight: '700',
  },
  subtitle: {
    color: XendColors.textSecondary,
    fontSize: 16,
    marginTop: 8,
  },
});