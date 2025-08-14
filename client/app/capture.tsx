import React, { useState } from 'react';
import { View, Button, Image } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { parseMenu } from '../lib/api';
import { useAppState } from '../lib/state';

export default function Capture() {
  const [uri, setUri] = useState<string | null>(null);
  const router = useRouter();
  const setItems = useAppState((s) => s.setItems);

  async function pickImage() {
    const res = await ImagePicker.launchImageLibraryAsync({ base64: true });
    if (!res.canceled) {
      const imageUri = res.assets[0].uri;
      setUri(imageUri);
      const items = await parseMenu(imageUri);
      setItems(items);
      router.push('/analyze');
    }
  }

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      {uri && <Image source={{ uri }} style={{ width: 200, height: 200 }} />}
      <Button title="Select Menu Photo" onPress={pickImage} />
    </View>
  );
}
