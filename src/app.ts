import express from 'express';
import ticketsRouter from './routes/tickets';

const app = express();

app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ data: { status: 'ok' }, error: null, meta: null });
});

app.use('/api/tickets', ticketsRouter);

export default app;
