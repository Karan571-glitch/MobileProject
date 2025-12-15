import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';

import GraphCanvas from '../components/GraphCanvas';

export default function GraphScreen() {
  const [expression, setExpression] = useState('x');
  const [plotKey, setPlotKey] = useState(0);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={{ paddingBottom: 120 }}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      {/* INPUT CARD */}
      <View style={styles.card}>
        <Text style={styles.title}>Graph Plotter</Text>

        <Text style={styles.label}>Function f(x)</Text>

        <TextInput
          value={expression}
          onChangeText={setExpression}
          placeholder="e.g. x, x+5, 2*x, x*x"
          placeholderTextColor="#9ca3af"
          style={styles.input}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={() => setPlotKey((k) => k + 1)}
        >
          <Text style={styles.buttonText}>Plot</Text>
        </TouchableOpacity>
      </View>

      {/* GRAPH BOX */}
      <View style={styles.graphCard}>
        <GraphCanvas key={plotKey} expression={expression} />
      </View>
    </ScrollView>
  );
}

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#0b132b',
    paddingHorizontal: 16,
    paddingTop: 16,
  },

  card: {
    backgroundColor: '#1f2933',
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
  },

  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 12,
  },

  label: {
    fontSize: 13,
    color: '#cbd5e1',
    marginBottom: 6,
  },

  input: {
    backgroundColor: '#374151',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    color: '#fff',
    marginBottom: 14,
  },

  button: {
    backgroundColor: '#ff7a18',
    borderRadius: 16,
    paddingVertical: 12,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },

  graphCard: {
    height: 300,
    backgroundColor: '#1f2933',
    borderRadius: 22,
    padding: 12,
    justifyContent: 'center',
  },
});
