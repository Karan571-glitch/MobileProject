import React from 'react';
import { View } from 'react-native';
import Svg, { Line, Polyline, Rect, Defs, ClipPath } from 'react-native-svg';

export default function GraphCanvas({ expression }) {
  const size = 260;
  const center = size / 2;
  const padding = 10;
  const graphSize = size - padding * 2;

  // Safe evaluator
  const fn = (x) => {
    if (!expression || expression.trim() === '') return null;
    try {
      return Function('x', `return ${expression}`)(x);
    } catch {
      return null;
    }
  };

  const points = [];

  for (let x = -10; x <= 10; x += 0.2) {
    const y = fn(x);
    if (y === null || !isFinite(y)) continue;

    // Clamp values
    const cx = Math.max(-10, Math.min(10, x));
    const cy = Math.max(-10, Math.min(10, y));

    const px = padding + ((cx + 10) / 20) * graphSize;
    const py = padding + ((10 - cy) / 20) * graphSize;

    points.push(`${px},${py}`);
  }

  return (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size}>
        <Defs>
          <ClipPath id="clip">
            <Rect
              x={padding}
              y={padding}
              width={graphSize}
              height={graphSize}
              rx={14}
            />
          </ClipPath>
        </Defs>

        {/* GREEN BOUNDARY BOX */}
        <Rect
          x={padding}
          y={padding}
          width={graphSize}
          height={graphSize}
          rx={14}
          stroke="#22c55e"
          strokeWidth="2"
          fill="none"
        />

        {/* AXES */}
        <Line
          x1={padding}
          y1={center}
          x2={size - padding}
          y2={center}
          stroke="#6b7280"
          strokeWidth="1"
        />
        <Line
          x1={center}
          y1={padding}
          x2={center}
          y2={size - padding}
          stroke="#6b7280"
          strokeWidth="1"
        />

        {/* GRAPH LINE (CLIPPED) */}
        {points.length > 1 && (
          <Polyline
            points={points.join(' ')}
            fill="none"
            stroke="#22c55e"
            strokeWidth="2.5"
            clipPath="url(#clip)"
          />
        )}
      </Svg>
    </View>
  );
}
