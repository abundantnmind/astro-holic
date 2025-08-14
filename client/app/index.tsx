import { Link } from 'expo-router';
import React from 'react';
import { View, Text, Button } from 'react-native';

export default function Home() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Welcome</Text>
      <Link href="/capture" asChild>
        <Button title="Start" />
      </Link>
    </View>
  );
}
