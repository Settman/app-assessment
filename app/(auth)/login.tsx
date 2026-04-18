import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { LabeledField } from '@/components/LabeledField';
import { PrimaryButton } from '@/components/PrimaryButton';
import { SupportChatButton } from '@/components/SupportChatButton';
import { TrustFooter } from '@/components/TrustFooter';
import { XendColors, XendRadii, XendSpace } from '@/constants/xend-theme';

export default function LoginScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <SupportChatButton onPress={() => {}} />
      </View>

      <View style={styles.content}>
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={40} color={XendColors.textMuted} />
          </View>
          <Text style={styles.welcomeText}>Welcome, Michael_Chuks</Text>
        </View>

        <Text style={styles.title}>Enter your password</Text>

        <View style={styles.form}>
          <LabeledField
            label="Your Password"
            placeholder="••••••••"
            leftIcon="lock-closed-outline"
            secure
          />
        </View>

        <Pressable style={styles.forgotPassword}>
          <Text style={styles.forgotText}>Forgot Password?</Text>
        </Pressable>

        <View style={styles.biometric}>
          <View style={styles.scanner}>
            <Ionicons name="scan-outline" size={32} color={XendColors.orange} />
          </View>
        </View>

        <PrimaryButton
          label="Login"
          onPress={() => router.replace('/(tabs)')}
          variant="navy"
          style={styles.button}
        />

        <Pressable style={styles.switchAccount}>
          <Text style={styles.switchText}>
            Not you? <Text style={styles.switchHighlight}>Switch account</Text>
          </Text>
        </Pressable>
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
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: XendColors.backgroundElevated,
    borderWidth: 2,
    borderColor: XendColors.primaryBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  welcomeText: {
    color: XendColors.text,
    fontSize: 18,
    fontWeight: '600',
  },
  title: {
    color: XendColors.text,
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 24,
  },
  form: {
    marginBottom: 16,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: 24,
  },
  forgotText: {
    color: XendColors.text,
    fontSize: 14,
    fontWeight: '500',
  },
  biometric: {
    alignItems: 'center',
    marginBottom: 24,
  },
  scanner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: XendColors.backgroundElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    marginBottom: 16,
  },
  switchAccount: {
    alignItems: 'center',
  },
  switchText: {
    color: XendColors.textSecondary,
    fontSize: 14,
  },
  switchHighlight: {
    color: XendColors.orange,
    fontWeight: '600',
  },
});