import 'dotenv/config';
import app from './app.js';
import logger from './utils/logger.js';

const PORT: number = Number(process.env.PORT ?? 4100);

app.listen(PORT, () => {
  logger.info(`boilerplate-generator backend listening on :${PORT}`);
});
