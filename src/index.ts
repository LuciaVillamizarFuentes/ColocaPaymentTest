import express from 'express';
import { router as apiRouter } from './routes';
import { requestLogger } from './middleware/requestLogger';

const app = express();
const PORT = process.env.PORT || 3050;

app.use(express.json());

app.use(requestLogger);

// Rutas
app.use('/api', apiRouter);

// Manejo de errores básico
app.use((err: any, req: any, res: any, next: any) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'INTERNAL_ERROR', message: err?.message || 'Unexpected error' });
});



app.listen(PORT, () => {
  console.log(`Bank integration API listening on port ${PORT}`);
});
