import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { LabeledField } from '@/components/LabeledField';
import { PrimaryButton } from '@/components/PrimaryButton';
import { SupportChatButton } from '@/components/SupportChatButton';
import { TrustFooter } from '@/components/TrustFooter';
import { XendColors, XendSpace } from '@/constants/xend-theme';

export default function EmailScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <SupportChatButton onPress={() => {}} />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Welcome</Text>
        <Text style={styles.subtitle}>Enter your email address</Text>

        <View style={styles.form}>
          <LabeledField
            label="Email"
            placeholder="Enter your Email"
            leftIcon="mail-outline"
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <PrimaryButton
          label="Continue"
          onPress={() => router.push('/(auth)/login')}
          variant="navy"
          style={styles.button}
        />
      </View>

      <TrustFooter />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: XendColors.background,
  },
  header: {
    alignItems: 'flex-end',
    padding: XendSpace.screenX,
  },
  content: {
    flex: 1,
    paddingHorizontal: XendSpace.screenX,
    paddingTop: 40,
  },
  title: {
    color: XendColors.text,
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    color: XendColors.text,
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 32,
  },
  form: {
    marginBottom: 24,
  },
  button: {
    marginTop: 8,
  },
});