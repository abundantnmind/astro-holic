import { Item } from './types';

export async function parseMenu(image: string | Buffer): Promise<Item[]> {
  // TODO: integrate with OpenAI vision API
  return [
    { id: '1', name: 'Grilled Chicken Salad', price: { amount: 10, currency: 'USD' } },
    { id: '2', name: 'Fried Fish', price: { amount: 12, currency: 'USD' } },
  ];
}

export async function speak(text: string): Promise<{ audioUrl: string }> {
  // TODO: integrate with TTS
  return { audioUrl: 'https://example.com/audio.mp3' };
}
