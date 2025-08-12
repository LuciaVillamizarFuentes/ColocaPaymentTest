import { BankClient, BankTransferRequest, BankTransferResponse, BankError } from '../ports/bankClient';
import { RateLimiter } from './rateLimiter';
import { CircuitBreaker } from './circuitBreaker';

export class BankClientWrapper implements BankClient {
  private limiter: RateLimiter;
  private cb: CircuitBreaker;

  constructor(private inner: BankClient, private rateLimitKey: string, maxPerWindow = 100, windowMs = 60000) {
    this.limiter = new RateLimiter(maxPerWindow, windowMs);
    this.cb = new CircuitBreaker(3, 30000);
  }

  public async initiateTransfer(req: BankTransferRequest): Promise<BankTransferResponse> {
    if (!this.limiter.tryAcquire(this.rateLimitKey)) {
      throw new BankError('Rate limit exceeded', 'TRANSIENT');
    }

    try {
      const res = await this.cb.call(() => this.inner.initiateTransfer(req));
      if (res && res.finalStatus === 'FAILED') {
        throw new BankError('Bank operation failed', 'TRANSIENT');
      }
      return res;
    } catch (err: any) {
      if (err?.message === 'CircuitBreakerOpen') {
        throw new BankError('Bank service unavailable (circuit breaker)', 'TRANSIENT');
      }
      if (err instanceof (BankError as any)) throw err;
      throw new BankError(err?.message || 'Unknown bank error', 'TRANSIENT');
    }
  }
}
