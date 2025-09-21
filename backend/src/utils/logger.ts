import pino from 'pino';

const logger = pino({
  level: process.env.LOG_LEVEL ?? 'info',
  base: undefined,
  transport: process.env.NODE_ENV === 'production' ? undefined : { target: 'pino-pretty' },
});

export default logger;
