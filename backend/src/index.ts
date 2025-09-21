import 'dotenv/config';
import { createApp } from './app.js';
import logger from './utils/logger.js';

const PORT: number = Number(process.env.PORT ?? 4100);

const app = createApp();

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    logger.info(`boilerplate-generator backend listening on :${PORT}`);
  });
}

export default app;
