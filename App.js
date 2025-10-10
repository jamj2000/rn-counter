import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import FAB from './components/FAB';
import Boton from './components/Boton';

export default function App() {
  const [count, setCount] = useState(10);

  const incrementar = () => setCount(count + 1)

  return (
    <View style={styles.container}>
      <Text style={styles.textHuge}>{count}</Text>

      <FAB
        label="+1"
        onPress={() => setCount(count + 1)}
        onLongPress={() => setCount(0)}
        position="right"
      />

      <FAB label="Reset" onPress={() => setCount(0)} position="left" />

      <Boton style={styles.boton} onPress={incrementar} >
        <Text style={styles}>Incrementar</Text>
      </Boton>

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
    fontSize: 120,
    fontWeight: '100',
  },

  boton: {
    padding: 20,
  }
});


