import express from 'express';
import { parseMenu, speak } from './ai';
import { estimateNutrition } from './nutrition';
import { recommend } from './recommend';
import { Item, UserPrefs } from './types';

const router = express.Router();

router.post('/vision/parse-menu', async (req, res) => {
  const { image } = req.body;
  const items = await parseMenu(image);
  res.json({ items });
});

router.post('/nutrition/analyze', (req, res) => {
  const { items } = req.body as { items: Item[] };
  const analyzed = estimateNutrition(items);
  res.json({ items: analyzed });
});

router.post('/recommend', (req, res) => {
  const { items, prefs } = req.body as { items: Item[]; prefs: UserPrefs };
  const analyzed = estimateNutrition(items);
  const result = recommend(analyzed, prefs);
  res.json(result);
});

router.post('/tts/speak', async (req, res) => {
  const { text } = req.body;
  const audio = await speak(text);
  res.json(audio);
});

export default router;
