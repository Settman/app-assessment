import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SocialButton } from '@/components/SocialButton';
import { SupportChatButton } from '@/components/SupportChatButton';
import { TrustFooter } from '@/components/TrustFooter';
import { XendColors, XendRadii, XendSpace } from '@/constants/xend-theme';

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <SupportChatButton onPress={() => {}} />
      </View>

      <View style={styles.content}>
        <View style={styles.logoSection}>
          <View style={styles.logoCircle}>
            <View style={styles.bars}>
              <View style={[styles.bar, { height: 14, backgroundColor: XendColors.orange }]} />
              <View style={[styles.bar, { height: 22, backgroundColor: '#8B5CF6' }]} />
              <View style={[styles.bar, { height: 18, backgroundColor: XendColors.primaryBlue }]} />
            </View>
          </View>
        </View>

        <Text style={styles.title}>Welcome to the{'\n'}Future of finance</Text>
        <Text style={styles.subtitle}>
          To get started create an account, if you already have an account we will log you in
        </Text>

        <View style={styles.buttons}>
          <SocialButton
            icon={<Ionicons name="mail-outline" size={20} color={XendColors.white} />}
            label="Continue with Email"
            onPress={() => router.push('/(auth)/email')}
            variant="filled"
          />
          <SocialButton
            icon={<Text style={styles.googleIcon}>G</Text>}
            label="Continue with Google"
            onPress={() => {}}
          />
          <SocialButton
            icon={<Ionicons name="logo-apple" size={20} color={XendColors.white} />}
            label="Continue with Apple"
            onPress={() => {}}
          />
        </View>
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
    alignItems: 'center',
    paddingTop: 40,
  },
  logoSection: {
    marginBottom: 32,
  },
  logoCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: XendColors.backgroundElevated,
    borderWidth: 4,
    borderColor: '#D4A574',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bars: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 4,
  },
  bar: {
    width: 8,
    borderRadius: 4,
  },
  title: {
    color: XendColors.text,
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 16,
  },
  subtitle: {
    color: XendColors.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 40,
    paddingHorizontal: 20,
  },
  buttons: {
    width: '100%',
    gap: 12,
  },
  googleIcon: {
    color: '#4285F4',
    fontSize: 18,
    fontWeight: '700',
  },
});