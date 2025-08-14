# Healthy Menu Recommendation App

This project provides a minimal prototype for a mobile app and companion server that helps users photograph a restaurant menu and receive healthy meal recommendations.

## Structure

- `client/` – React Native (Expo) app
- `server/` – Express server in TypeScript

## Running the Server

```bash
cd server
npm install   # install dependencies
npm run dev   # start development server
```

Run tests and lint:

```bash
npm test
npm run lint
```

## Running the Client

```bash
cd client
npm install
npm run dev
```

The client expects the server running at `http://localhost:3000` or set `EXPO_PUBLIC_API_URL` in `.env`.

## Environment Variables

Both `client/.env.example` and `server/.env.example` list the required keys:

- `OPENAI_API_KEY`
- `TTS_VOICE`
- `VISION_MODEL`
- `TEXT_MODEL`

These keys are optional for running the mock demo.
