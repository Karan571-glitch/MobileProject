import React from 'react';
import { Text, Pressable, StyleSheet } from 'react-native';

export default function CalcButton({ label, onPress, type = 'number', wide }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        wide && styles.wide,
        styles[type],
        pressed && styles.pressed,
      ]}
    >
      <Text style={styles.text}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 58,
    flex: 1,
    margin: 6,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  wide: {
    flex: 2,
  },

  text: {
    fontSize: 20,
    color: '#fff',
    fontWeight: '500',
  },

  number: {
    backgroundColor: '#3a3f45',
  },

  operator: {
    backgroundColor: '#f97316',
  },

  equals: {
    backgroundColor: '#22c55e',
  },

  pressed: {
    opacity: 0.8,
  },
});
