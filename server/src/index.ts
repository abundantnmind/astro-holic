import express from 'express';
import routes from './routes';

const app = express();
app.use(express.json({ limit: '10mb' }));
app.use(routes);

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
