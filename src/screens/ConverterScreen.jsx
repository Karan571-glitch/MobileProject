import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import commonStyles from '../styles/commonStyles';

const UNITS = {
  Length: {
    Kilometer: 1000,
    Meter: 1,
    Centimeter: 0.01,
  },
  Mass: {
    Kilogram: 1,
    Gram: 0.001,
    Pound: 0.453592,
  },
  Temperature: {
    Celsius: 'C',
    Fahrenheit: 'F',
  },
};

export default function ConverterScreen() {
  const [category, setCategory] = useState('Length');
  const [fromUnit, setFromUnit] = useState('Kilometer');
  const [toUnit, setToUnit] = useState('Meter');
  const [value, setValue] = useState('');
  const [result, setResult] = useState(null);

  const convert = () => {
    if (!value) return;

    const num = parseFloat(value);
    let res = 0;

    if (category === 'Temperature') {
      if (fromUnit === 'Celsius' && toUnit === 'Fahrenheit')
        res = num * 1.8 + 32;
      else if (fromUnit === 'Fahrenheit' && toUnit === 'Celsius')
        res = (num - 32) / 1.8;
      else res = num;
    } else {
      const base = num * UNITS[category][fromUnit];
      res = base / UNITS[category][toUnit];
    }

    setResult(res.toFixed(2)); // ✅ only 2 decimals
  };

  return (
    <ScrollView
      style={commonStyles.screen}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.card}>
        <Text style={styles.title}>Unit Converter</Text>
        <Text style={styles.subtitle}>
          Convert between length, mass, and temperature
        </Text>

        {/* Category */}
        <Text style={styles.label}>Category</Text>
        <View style={styles.pickerWrapper}>
          <Picker
            selectedValue={category}
            onValueChange={(v) => {
              setCategory(v);
              const units = Object.keys(UNITS[v]);
              setFromUnit(units[0]);
              setToUnit(units[1] || units[0]);
              setResult(null);
            }}
            style={styles.picker}
            dropdownIconColor="#fff"
            mode="dropdown"
          >
            {Object.keys(UNITS).map((c) => (
              <Picker.Item key={c} label={c} value={c} />
            ))}
          </Picker>
        </View>

        {/* From */}
        <Text style={styles.label}>From</Text>
        <View style={styles.pickerWrapper}>
          <Picker
            selectedValue={fromUnit}
            onValueChange={setFromUnit}
            style={styles.picker}
            dropdownIconColor="#fff"
            mode="dropdown"
          >
            {Object.keys(UNITS[category]).map((u) => (
              <Picker.Item key={u} label={u} value={u} />
            ))}
          </Picker>
        </View>

        {/* To */}
        <Text style={styles.label}>To</Text>
        <View style={styles.pickerWrapper}>
          <Picker
            selectedValue={toUnit}
            onValueChange={setToUnit}
            style={styles.picker}
            dropdownIconColor="#fff"
            mode="dropdown"
          >
            {Object.keys(UNITS[category]).map((u) => (
              <Picker.Item key={u} label={u} value={u} />
            ))}
          </Picker>
        </View>

        {/* Value */}
        <Text style={styles.label}>Value</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          placeholder="Enter value"
          placeholderTextColor="#9ca3af"
          value={value}
          onChangeText={setValue}
        />

        {/* Convert */}
        <TouchableOpacity style={styles.button} onPress={convert}>
          <Text style={styles.buttonText}>Convert</Text>
        </TouchableOpacity>

        {/* Result */}
        {result !== null && (
          <View style={styles.resultBox}>
            <Text style={styles.resultLabel}>Result</Text>
            <Text style={styles.resultText}>{result}</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = {
  container: {
    padding: 14,
    paddingBottom: 30,
  },

  card: {
    backgroundColor: '#1f2933',
    borderRadius: 20,
    padding: 16,
  },

  title: {
    color: '#fff',
    fontSize: 21,
    fontWeight: '700',
  },

  subtitle: {
    color: '#9ca3af',
    fontSize: 13,
    marginBottom: 16,
  },

  label: {
    color: '#cbd5e1',
    fontSize: 12,
    marginBottom: 4,
    marginTop: 10,
  },

  pickerWrapper: {
    backgroundColor: '#111827',
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: 6, // ✅ prevents overlap issues
  },

  picker: {
    height: Platform.OS === 'android' ? 46 : 180,
    color: '#fff',
  },

  input: {
    backgroundColor: '#111827',
    color: '#fff',
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginTop: 4,
  },

  button: {
    backgroundColor: '#ff7a18',
    paddingVertical: 13,
    borderRadius: 16,
    marginTop: 18,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },

  resultBox: {
    marginTop: 20,
    padding: 14,
    backgroundColor: '#111827',
    borderRadius: 16,
    alignItems: 'center',
  },

  resultLabel: {
    color: '#9ca3af',
    fontSize: 12,
    marginBottom: 4,
  },

  resultText: {
    color: '#25D366',
    fontSize: 20,
    fontWeight: '700',
  },
};
