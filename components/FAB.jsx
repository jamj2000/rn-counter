import { useState } from 'react';
import { Text, Pressable, StyleSheet, TouchableOpacity } from 'react-native';


export default function FAB({
  label,
  onPress,
  onLongPress,
  position = 'right',
}) {


  return (
    <Pressable
      style={({ pressed }) => [
        styles.floatingButton,
        position === 'right' ? styles.positionRight : styles.positionLeft,
        pressed ? { opacity: 0.7 } : { opacity: 1 },
      ]}
      onPress={onPress}
      onLongPress={onLongPress}
    >
      <Text style={[{ color: 'white', fontSize: 30 }, { color: 'lightblue' }]}>{label}</Text>
    </Pressable >
  );
}

const styles = StyleSheet.create({
  floatingButton: {
    position: 'absolute',
    bottom: 20,

    backgroundColor: '#65558F',
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    elevation: 3,
    shadowRadius: 4,
  },

  positionRight: {
    right: 20,
  },
  positionLeft: {
    left: 20,
  },
});
