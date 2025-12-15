import React from 'react';
import { View } from 'react-native';
import commonStyles from '../styles/commonStyles';

export default function GlassCard({ children, style }) {
  return (
    <View style={[commonStyles.glassCard, style]}>
      {children}
    </View>
  );
}
