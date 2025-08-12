export class RateLimiter {
    private buckets: Map<string, { count: number; windowStart: number }>;
  
    constructor(private max: number = 100, private windowMs: number = 60_000) {
      this.buckets = new Map();
    }
  
    public tryAcquire(key: string): boolean {
      const now = Date.now();
      const bucket = this.buckets.get(key);
  
      if (!bucket || now - bucket.windowStart > this.windowMs) {
        this.buckets.set(key, { count: 1, windowStart: now });
        return true;
      }
  
      if (bucket.count < this.max) {
        bucket.count += 1;
        return true;
      }
  
      return false;
    }
  
    public reset(key: string) {
      this.buckets.delete(key);
    }
  }
  