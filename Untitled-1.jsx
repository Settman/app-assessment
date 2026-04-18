
import { TextInput, Button, Switch, View, Text, StyleSheet, Pressable, KeyboardAvoidingView, Platform } from 'react-native';
import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  const [isEnabled, setIsEnabled] = useState(false);

  const toggleSwitch = () => setIsEnabled((prev) => !prev);

  return (
    <KeyboardAvoidingView
      style={styles.safe}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.container}>
        <Text style={styles.title}>Expo Go Quick Tester</Text>

        <View style={styles.row}>
          <Button title="-" onPress={() => setCount((c) => Math.max(0, c - 1))} />
          <Text style={styles.count}>{count}</Text>
          <Button title="+" onPress={() => setCount((c) => c + 1)} />
        </View>

        <TextInput
          style={styles.input}
          placeholder="Type something"
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
          testID="input-name"
        />

        <Text style={styles.output}>You typed: {name || '<empty>'}</Text>

        <View style={styles.switchRow}>
          <Text>{isEnabled ? 'Switch is ON' : 'Switch is OFF'}</Text>
          <Switch onValueChange={toggleSwitch} value={isEnabled} />
        </View>

        <Pressable
          onPress={() => {
            setCount(0);
            setName('');
            setIsEnabled(false);
          }}
          style={({ pressed }) => [styles.resetButton, pressed && styles.pressed]}
        >
          <Text style={styles.resetText}>Reset All</Text>
        </Pressable>

        <StatusBar style="auto" />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '100%',
    marginVertical: 12,
  },
  count: {
    fontSize: 32,
    width: 70,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#666',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginVertical: 12,
  },
  output: {
    fontSize: 18,
    marginVertical: 8,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginVertical: 12,
  },
  resetButton: {
    marginTop: 30,
    backgroundColor: '#2196f3',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  pressed: {
    opacity: 0.7,
  },
  resetText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
  },
});