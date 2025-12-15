import React, { useState } from 'react';
import { View } from 'react-native';
import Display from '../components/Display';
import CalcButton from '../components/CalcButton';
import { calculate } from '../logic/calculatorLogic';
import commonStyles from '../styles/commonStyles';
import { saveHistory } from '../storage/historyService';

export default function CalculatorScreen() {
  const [expression, setExpression] = useState('');

  const press = (val) => setExpression((prev) => prev + val);
  const clear = () => setExpression('');
  const equals = async () => {
    const result = calculate(expression);
    setExpression(result);
    if (result !== 'Error') {
      await saveHistory(expression, result);
    }
  };

  const buttons = [
    { label: '7', onPress: () => press('7') },
    { label: '8', onPress: () => press('8') },
    { label: '9', onPress: () => press('9') },
    { label: '÷', type: 'operator', onPress: () => press('/') },

    { label: '4', onPress: () => press('4') },
    { label: '5', onPress: () => press('5') },
    { label: '6', onPress: () => press('6') },
    { label: '×', type: 'operator', onPress: () => press('*') },

    { label: '1', onPress: () => press('1') },
    { label: '2', onPress: () => press('2') },
    { label: '3', onPress: () => press('3') },
    { label: '−', type: 'operator', onPress: () => press('-') },

    { label: 'C', onPress: clear },
    { label: '0', onPress: () => press('0') },
    { label: '=', type: 'equals', onPress: equals },
    { label: '+', type: 'operator', onPress: () => press('+') },
  ];

return (
  <View style={[commonStyles.screen, { padding: 16 }]}>
    <Display value={expression || '0'} />

    {/* Row 1 */}
    <View style={styles.row}>
      <CalcButton label="AC" onPress={clear} />
      <CalcButton label="DEL" onPress={() => setExpression(prev => prev.slice(0, -1))} />
      <CalcButton label="÷" type="operator" onPress={() => press('/')} />
    </View>

    {/* Row 2 */}
    <View style={styles.row}>
      <CalcButton label="7" onPress={() => press('7')} />
      <CalcButton label="8" onPress={() => press('8')} />
      <CalcButton label="9" onPress={() => press('9')} />
      <CalcButton label="×" type="operator" onPress={() => press('*')} />
    </View>

    {/* Row 3 */}
    <View style={styles.row}>
      <CalcButton label="4" onPress={() => press('4')} />
      <CalcButton label="5" onPress={() => press('5')} />
      <CalcButton label="6" onPress={() => press('6')} />
      <CalcButton label="−" type="operator" onPress={() => press('-')} />
    </View>

    {/* Row 4 */}
    <View style={styles.row}>
      <CalcButton label="1" onPress={() => press('1')} />
      <CalcButton label="2" onPress={() => press('2')} />
      <CalcButton label="3" onPress={() => press('3')} />
      <CalcButton label="+" type="operator" onPress={() => press('+')} />
    </View>

    {/* Row 5 */}
    <View style={styles.row}>
      <CalcButton label="0" wide onPress={() => press('0')} />
      <CalcButton label="." onPress={() => press('.')} />
      <CalcButton label="=" type="equals" onPress={equals} />
    </View>
  </View>
);

}
const styles = {
  row: {
    flexDirection: 'row',
    marginBottom: 8,
    justifyContent: 'space-between',
  },
};

