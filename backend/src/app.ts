import cors from 'cors';
import express, { Express, Request, Response, NextFunction } from 'express';
import templateRoutes from './routes/templateRoutes.js';
import logger from './utils/logger.js';

export function createApp(): Express {
  const app: Express = express();

  app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
  }));
  app.use(express.json());

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.use('/api/templates', templateRoutes);

  app.use((_req, res) => {
    res.status(404).json({ error: 'Route not found' });
  });

  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    logger.error({ err }, 'Unhandled error');
    res.status(500).json({ error: 'Internal Server Error' });
  });

  return app;
}

export default createApp();
