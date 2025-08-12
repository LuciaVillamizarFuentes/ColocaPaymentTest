import Redis from 'ioredis';
import { RateLimiterRedis } from 'rate-limiter-flexible';
import { Request, Response, NextFunction } from 'express';

const redisClient = new Redis(process.env.REDIS_URL ?? '');

export const webhookLimiter = new RateLimiterRedis({
  storeClient: redisClient,
  keyPrefix: 'rl:webhook:',
  points: 100,
  duration: 60,     
  blockDuration: 60,  
});

export const rateLimitMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  const key = (req.headers['x-api-key'] as string) || req.ip;

  try {
    await webhookLimiter.consume(key ?? '');
    next();
  } catch (err) {
    res.status(429).json({ error: 'Too many webhook requests. Please try again later.' });
  }
};