import { StyleSheet } from 'react-native';
import colors from './colors';

const commonStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },

  glassCard: {
    backgroundColor: colors.glass,
    borderColor: colors.glassBorder,
    borderWidth: 1,
    borderRadius: 24,
    padding: 16,
  },

  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  pickerBox: {
  backgroundColor: '#374151',
  borderRadius: 12,
  marginBottom: 14,
  overflow: 'hidden',
},

resultText: {
  marginTop: 18,
  textAlign: 'center',
  fontSize: 16,
  color: '#d1d5db',
},

});

export default commonStyles;
