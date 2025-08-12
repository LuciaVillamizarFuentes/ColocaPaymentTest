import { IWebhookPayload } from "../domain/models/types";
import { ReceiptGenerator } from "../domain/ReceiptGenerator";
import { OperationRepository } from "../domain/services/OperationRepository";
import { WebhookService } from "../domain/services/webhookService";
import { IdempotencyStore } from "../infra/IdempotencyStore";



describe('WebhookService', () => {
  let service: WebhookService;

  beforeEach(() => {
    service = new WebhookService(
      new IdempotencyStore(),
      new ReceiptGenerator(),
      new OperationRepository()
    );
  });

  const basePayload: IWebhookPayload = {
    event_id: 'evt1',
    transaction_id: 'tx1',
    status: 'in_progress',
    amount: 100,
    fees: 5,
    timestamp: '2025-08-11T12:00:00Z',
    type: 'payment'
  };

  it('debe procesar evento nuevo', async () => {
    const result = await service.processEvent(basePayload);
    expect(result.operation.transaction_id).toBe('tx1');
  });

  it('debe generar recibo si estado es finished', async () => {
    const payload = { ...basePayload, event_id: 'evt2', status: 'finished' };
    const result = await service.processEvent(payload);
    expect(result.receipt).not.toBeNull();
  });

  it('debe rechazar evento duplicado', async () => {
    await service.processEvent(basePayload);
    await expect(service.processEvent(basePayload)).rejects.toThrow('Evento duplicado');
  });
});
