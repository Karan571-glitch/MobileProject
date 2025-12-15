import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getHistory, clearHistory } from '../storage/historyService';
import commonStyles from '../styles/commonStyles';

export default function HistoryScreen() {
  const [history, setHistory] = useState([]);

  const loadHistory = async () => {
    const data = await getHistory();
    setHistory(data);
  };

  
  useFocusEffect(
    useCallback(() => {
      loadHistory();
    }, [])
  );

  const clearAll = async () => {
    await clearHistory();
    setHistory([]);
  };

  const renderItem = ({ item }) => (
    <View
      style={{
        backgroundColor: '#1e293b',
        padding: 12,
        borderRadius: 10,
        marginBottom: 10,
      }}
    >
      <Text style={{ color: '#94a3b8', fontSize: 14 }}>
        {item.expression}
      </Text>
      <Text style={{ color: '#22c55e', fontSize: 18, marginTop: 4 }}>
        = {item.result}
      </Text>
    </View>
  );

  return (
    <View style={[commonStyles.screen, { padding: 16 }]}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginBottom: 16,
        }}
      >
        <Text style={{ fontSize: 22, color: '#e5e7eb' }}>
          History
        </Text>

        {history.length > 0 && (
          <TouchableOpacity onPress={clearAll}>
            <Text style={{ color: '#ef4444', fontSize: 16 }}>
              Clear
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {history.length === 0 ? (
        <Text style={{ color: '#64748b', textAlign: 'center' }}>
          No history yet
        </Text>
      ) : (
        <FlatList
          data={history}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}
