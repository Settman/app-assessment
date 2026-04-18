import { Link, Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { XendColors } from '@/constants/xend-theme';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Oops!' }} />
      <View style={styles.container}>
        <Text style={styles.title}>This screen doesnt exist.</Text>
        <Link href="/" style={styles.link}>
          <Text style={styles.linkText}>Go to home screen!</Text>
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: XendColors.background,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: XendColors.text,
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
  linkText: {
    color: XendColors.primaryBlue,
    fontSize: 14,
  },
});