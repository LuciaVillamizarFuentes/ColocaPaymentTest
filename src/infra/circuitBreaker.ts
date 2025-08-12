export class CircuitBreaker {
    private state: 'CLOSED' | 'OPEN' | 'HALF';
    private failureCount: number;
    private lastFailure: number;
    private openUntil: number;
    constructor(private failureThreshold: number = 5, private resetTimeoutMs: number = 30000) {
      this.state = 'CLOSED';
      this.failureCount = 0;
      this.lastFailure = 0;
      this.openUntil = 0;
    }
  
    public async call<T>(fn: () => Promise<T>): Promise<T> {
      const now = Date.now();
      if (this.state === 'OPEN') {
        if (now >= this.openUntil) {
          this.state = 'HALF';
        } else {
          throw new Error('CircuitBreakerOpen');
        }
      }
  
      try {
        const res = await fn();
        this.onSuccess();
        return res;
      } catch (e) {
        this.onFailure();
        throw e;
      }
    }
  
    private onSuccess() {
      this.state = 'CLOSED';
      this.failureCount = 0;
    }
  
    private onFailure() {
      this.failureCount += 1;
      this.lastFailure = Date.now();
      if (this.failureCount >= this.failureThreshold) {
        this.state = 'OPEN';
        this.openUntil = Date.now() + this.resetTimeoutMs;
      }
    }
  }
  