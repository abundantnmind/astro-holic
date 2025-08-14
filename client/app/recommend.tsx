import React, { useState } from 'react';
import { View, FlatList, Text, Button } from 'react-native';
import { useAppState } from '../lib/state';
import { getRecommendations, speak } from '../lib/api';
import NutritionSummary from '../components/NutritionSummary';
import { ItemNutrition } from '../lib/types';

export default function Recommend() {
  const nutrition = useAppState((s) => s.nutrition);
  const [result, setResult] = useState<any>(null);

  async function run() {
    const data = await getRecommendations(nutrition, { dietTags: [], avoidIngredients: [] });
    setResult(data);
  }

  async function explain() {
    if (result?.singles?.[0]) {
      await speak(result.singles[0].reason);
    }
  }

  return (
    <View style={{ flex: 1 }}>
      <Button title="Compute" onPress={run} />
      {result && (
        <>
          <FlatList
            data={result.singles as ItemNutrition[]}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <Text>{item.name} - {item.score}</Text>}
          />
          <NutritionSummary items={result.singles as ItemNutrition[]} />
          <Button title="Explain" onPress={explain} />
        </>
      )}
    </View>
  );
}
