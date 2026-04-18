import { Pressable, StyleSheet, Text, View } from 'react-native';

import { XendColors, XendRadii } from '@/constants/xend-theme';

type Tab = {
  id: string;
  label: string;
  icon?: string;
};

type Props = {
  tabs: Tab[];
  activeTab: string;
  onChange: (id: string) => void;
};

export function ToggleTabs({ tabs, activeTab, onChange }: Props) {
  return (
    <View style={styles.container}>
      {tabs.map((tab) => (
        <Pressable
          key={tab.id}
          onPress={() => onChange(tab.id)}
          style={[styles.tab, activeTab === tab.id && styles.activeTab]}>
          <Text style={[styles.label, activeTab === tab.id && styles.activeLabel]}>
            {tab.label}
            {tab.icon && ` ${tab.icon}`}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: XendColors.backgroundElevated,
    borderRadius: XendRadii.pill,
    padding: 4,
    marginHorizontal: 20,
    marginVertical: 16,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: XendRadii.pill,
  },
  activeTab: {
    backgroundColor: XendColors.primaryBlue,
  },
  label: {
    color: XendColors.textSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
  activeLabel: {
    color: XendColors.white,
  },
});