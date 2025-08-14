import React from 'react';
import { View, Text } from 'react-native';
import { ItemNutrition } from '../lib/types';
import MacroDonut from './MacroDonut';
import { summarize } from '../lib/utils';

export default function NutritionSummary({ items }: { items: ItemNutrition[] }) {
  const totals = summarize(items);
  return (
    <View style={{ padding: 16 }}>
      <Text>Total Calories: {totals.calories}</Text>
      <MacroDonut pct={totals.pct} />
    </View>
  );
}
