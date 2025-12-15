export function calculate(expression) {
  try {
    // Basic safety
    if (!expression) return '0';
    // eslint-disable-next-line no-eval
    const result = eval(expression);
    return result.toString();
  } catch {
    return 'Error';
  }
}
