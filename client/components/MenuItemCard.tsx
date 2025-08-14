import React from 'react';
import { View, Text } from 'react-native';
import { ItemNutrition } from '../lib/types';

export default function MenuItemCard({ item }: { item: ItemNutrition }) {
  return (
    <View style={{ padding: 8 }}>
      <Text>{item.name}</Text>
      <Text>{item.calories} kcal</Text>
    </View>
  );
}
