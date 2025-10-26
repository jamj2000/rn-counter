import { Text, Pressable, StyleSheet } from 'react-native';


export default function Button({
  label,
  onPress,
  onLongPress,
  position = 'right',
}) {


  return (
    <Pressable
      style={({ pressed }) => [
        styles.floatingButton,
        position === 'right' ? styles.positionRight : position === 'center' ? styles.positionCenter : styles.positionLeft,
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
  positionLeft: {
    left: 20,
  },
  positionCenter: {
    bottom: 20,
  },
  positionRight: {
    right: 20,
  },

});
