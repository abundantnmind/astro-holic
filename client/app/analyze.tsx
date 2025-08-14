import React from 'react';
import { View, FlatList, Button } from 'react-native';
import { Link } from 'expo-router';
import { useAppState } from '../lib/state';
import { analyzeNutrition } from '../lib/api';
import MenuItemCard from '../components/MenuItemCard';

export default function Analyze() {
  const items = useAppState((s) => s.items);
  const nutrition = useAppState((s) => s.nutrition);
  const setNutrition = useAppState((s) => s.setNutrition);

  React.useEffect(() => {
    async function fetchNutrition() {
      const data = await analyzeNutrition(items);
      setNutrition(data);
    }
    if (items.length) fetchNutrition();
  }, [items]);

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={nutrition}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MenuItemCard item={item} />}
      />
      <Link href="/recommend" asChild>
        <Button title="Recommend for Me" />
      </Link>
    </View>
  );
}
