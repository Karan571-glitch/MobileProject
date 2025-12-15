export const UNITS = {
  Length: {
    Meter: 1,
    Kilometer: 1000,
    Centimeter: 0.01,
    Millimeter: 0.001,
  },
  Mass: {
    Gram: 1,
    Kilogram: 1000,
    Pound: 453.592,
  },
};

export function convertValue(category, from, to, value) {
  if (!value || isNaN(value)) return '';

  const num = parseFloat(value);

  // Temperature is special (not ratio based)
  if (category === 'Temperature') {
    if (from === to) return num;

    if (from === 'Celsius' && to === 'Fahrenheit')
      return ((num * 9) / 5 + 32).toFixed(2);

    if (from === 'Fahrenheit' && to === 'Celsius')
      return (((num - 32) * 5) / 9).toFixed(2);

    if (from === 'Celsius' && to === 'Kelvin')
      return (num + 273.15).toFixed(2);

    if (from === 'Kelvin' && to === 'Celsius')
      return (num - 273.15).toFixed(2);

    if (from === 'Fahrenheit' && to === 'Kelvin')
      return (((num - 32) * 5) / 9 + 273.15).toFixed(2);

    if (from === 'Kelvin' && to === 'Fahrenheit')
      return (((num - 273.15) * 9) / 5 + 32).toFixed(2);
  }

  // Length / Mass
  const baseValue = num * UNITS[category][from];
  const result = baseValue / UNITS[category][to];
  return result.toFixed(4);
}
