import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import CalculatorScreen from '../screens/CalculatorScreen';
import ConverterScreen from '../screens/ConverterScreen';
import GraphScreen from '../screens/GraphScreen';
import HistoryScreen from '../screens/HistoryScreen';

const Tab = createBottomTabNavigator();

/* ---------------- CUSTOM TAB BAR ---------------- */
function CustomTabBar({ state, descriptors, navigation }) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.pill}>
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;

          const onPress = () => {
            navigation.navigate(route.name);
          };

          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              style={styles.tab}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.label,
                  isFocused && styles.activeLabel,
                ]}
              >
                {route.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

/* ---------------- NAVIGATOR ---------------- */
export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      <Tab.Screen name="Home" component={CalculatorScreen} />
      <Tab.Screen name="Convert" component={ConverterScreen} />
      <Tab.Screen name="Graph" component={GraphScreen} />
      <Tab.Screen name="History" component={HistoryScreen} />

    </Tab.Navigator>
  );
}

/* ---------------- STYLES ---------------- */
const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: 14,
    width: '100%',
    alignItems: 'center',
  },
  pill: {
    flexDirection: 'row',
    backgroundColor: '#4b5563',
    borderRadius: 28,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  tab: {
    paddingHorizontal: 20,
    paddingVertical: 6,
  },
  label: {
    fontSize: 14,
    color: '#e5e7eb',
  },
  activeLabel: {
    color: '#ffffff',
    fontWeight: '600',
  },
});
