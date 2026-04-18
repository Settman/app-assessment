import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SettingsItem } from '@/components/SettingsItem';
import { XendColors, XendRadii, XendSpace } from '@/constants/xend-theme';

export default function AccountScreen() {
  const insets = useSafeAreaInsets();
  const [biometrics, setBiometrics] = useState(false);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.title}>Account</Text>
        <Ionicons name="ellipsis-vertical" size={24} color={XendColors.text} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Section */}
        <View style={styles.profile}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={32} color={XendColors.textMuted} />
          </View>
          <Text style={styles.username}>@winer_kachi</Text>
          <View style={styles.copyButton}>
            <Ionicons name="copy-outline" size={18} color={XendColors.textMuted} />
          </View>
        </View>

        {/* Referral Banner */}
        <View style={styles.referralBanner}>
          <View>
            <Text style={styles.referralTitle}>Referral</Text>
            <Text style={styles.referralSubtitle}>Refer friends and earn points</Text>
          </View>
          <View style={styles.referralRight}>
            <Ionicons name="trophy" size={24} color="#F59E0B" />
            <Ionicons name="chevron-forward" size={20} color={XendColors.white} />
          </View>
        </View>

        {/* Settings List */}
        <View style={styles.settingsList}>
          <SettingsItem
            icon="person-outline"
            title="Account Settings"
            subtitle="Edit your profile and next of kin"
          />
          <SettingsItem
            icon="shield-checkmark-outline"
            title="Verify Phone Number"
            subtitle="Enable OTP notifications"
          />
          <SettingsItem
            icon="card-outline"
            title="KYC Verification"
            subtitle="Complete your KYC"
          />
          <SettingsItem
            icon="chatbubble-outline"
            title="Support"
            subtitle="Chat with our support agents"
          />
          <SettingsItem
            icon="finger-print-outline"
            title="Biometrics"
            subtitle="Enable Secure Login"
            showToggle
            value={biometrics}
            onValueChange={setBiometrics}
          />
          <SettingsItem
            icon="shield-outline"
            title="Security"
            subtitle="Add an extra layer of security"
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: XendColors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: XendSpace.screenX,
    paddingVertical: 12,
  },
  title: {
    color: XendColors.text,
    fontSize: 32,
    fontWeight: '700',
  },
  profile: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: XendSpace.screenX,
    marginBottom: 20,
    gap: 12,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: XendColors.backgroundElevated,
    borderWidth: 2,
    borderColor: XendColors.primaryBlue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  username: {
    color: XendColors.text,
    fontSize: 20,
    fontWeight: '700',
    flex: 1,
  },
  copyButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
   referralBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: XendColors.primaryBlue,
    borderRadius: XendRadii.lg,
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 24,
  },
  referralTitle: {
    color: XendColors.white,
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 4,
  },
  referralSubtitle: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
  },
  referralRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  settingsList: {
    marginHorizontal: 20,
    borderRadius: XendRadii.lg,
    overflow: 'hidden',
    gap: 1,
  },
});