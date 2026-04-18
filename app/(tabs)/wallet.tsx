import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AssetListItem } from '@/components/AssetListItem';
import { QuickActionButton } from '@/components/QuickActionButton';
import { ToggleTabs } from '@/components/ToggleTabs';
import { XendColors, XendSpace } from '@/constants/xend-theme';

const TABS = [
  { id: 'stablecoins', label: 'Stablecoins' },
  { id: 'utility', label: 'Utility' },
  { id: 'memes', label: 'Memes', icon: '🔥' },
];

const ASSETS = [
  {
    symbol: 'CNGN',
    name: 'Compliant Naira',
    balance: '1,200.00',
    value: '≈ $1,200',
    iconBg: '#8B5CF6',
    iconLetter: 'N',
  },
  {
    symbol: 'USDT',
    name: 'Tether USD',
    balance: '1,200.00',
    value: '≈ $1,200',
    iconBg: '#22C55E',
    iconLetter: 'T',
  },
  {
    symbol: 'USDC',
    name: 'USD Coin',
    balance: '1,200.00',
    value: '≈ $1,200',
    iconBg: '#3B82F6',
    iconLetter: '$',
  },
];

export default function WalletScreen() {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState('stablecoins');
  const [hidden, setHidden] = useState(false);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Text style={styles.title}>Wallets</Text>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Portfolio Card */}
        <View style={styles.portfolioCard}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardLabel}>My Asset Portfolio</Text>
            <Ionicons 
              name={hidden ? 'eye-off-outline' : 'eye-outline'} 
              size={20} 
              color={XendColors.white}
              onPress={() => setHidden(!hidden)}
            />
          </View>
          <Text style={styles.balance}>
            {hidden ? '**********' : '$ 12,480.22'}
          </Text>
        </View>

        {/* Quick Actions */}
        <View style={styles.actionsRow}>
          <QuickActionButton
            icon={<Ionicons name="add" size={24} color={XendColors.primaryBlue} />}
            label="Add Fund"
            onPress={() => {}}
          />
          <QuickActionButton
            icon={<Ionicons name="download-outline" size={24} color={XendColors.primaryBlue} />}
            label="Withdraw"
            onPress={() => {}}
          />
          <QuickActionButton
            icon={<Ionicons name="swap-vertical-outline" size={24} color={XendColors.primaryBlue} />}
            label="Swap"
            onPress={() => {}}
          />
          <QuickActionButton
            icon={<Ionicons name="document-text-outline" size={24} color={XendColors.primaryBlue} />}
            label="Statement"
            onPress={() => {}}
          />
        </View>

        {/* Tabs */}
        <ToggleTabs tabs={TABS} activeTab={activeTab} onChange={setActiveTab} />

        {/* Asset List */}
        <View style={styles.assetList}>
          {ASSETS.map((asset) => (
            <AssetListItem
              key={asset.symbol}
              {...asset}
              hidden={hidden}
            />
          ))}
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
  title: {
    color: XendColors.text,
    fontSize: 32,
    fontWeight: '700',
    marginHorizontal: XendSpace.screenX,
    marginVertical: 16,
  },
  portfolioCard: {
    backgroundColor: XendColors.primaryBlue,
    borderRadius: 20,
    padding: 20,
    marginHorizontal: XendSpace.screenX,
    marginBottom: 20,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardLabel: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 16,
    fontWeight: '600',
  },
  balance: {
    color: XendColors.white,
    fontSize: 36,
    fontWeight: '700',
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: XendSpace.screenX,
    marginBottom: 20,
  },
  assetList: {
    marginTop: 8,
  },
});