export class IdempotencyStore {
    private processedEvents: Map<string, number> = new Map();
  
    public async check(eventId: string): Promise<boolean> {
      return this.processedEvents.has(eventId);
    }
  
    public async save(eventId: string): Promise<void> {
      this.processedEvents.set(eventId, Date.now());
    }
  }
  