import React from 'react';
import { Svg, Circle } from 'react-native-svg';

export default function MacroDonut({ pct }: { pct: { protein: number; carbs: number; fat: number } }) {
  return (
    <Svg height="100" width="100">
      <Circle cx="50" cy="50" r="40" stroke="gray" strokeWidth="10" fill="lightgray" />
    </Svg>
  );
}
