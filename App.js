import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Button from './components/Button';

export default function App() {
  const [count, setCount] = useState(10);

  const incrementar = () => setCount(count + 2)
  const decrementar = () => setCount(count - 1)
  const reset = () => setCount(0)

  return (
    <View style={styles.container}>
      <Text style={styles.textHuge}>{count}</Text>

      <Button
        label="-1"
        onPress={decrementar}
        onLongPress={reset}
        position="left"
      />
      <Button
        label="Reset"
        onPress={reset}
        position="center"
      />
      <Button
        label="+1"
        onPress={incrementar}
        onLongPress={() => setCount(count + 5)}
        position="right"
      />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  textHuge: {
    fontSize: 180,
    fontWeight: '100',
  },

  boton: {
    padding: 20,
  }
});


