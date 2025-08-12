import { IdempotencyStore } from "../../infra/IdempotencyStore";
import { IOperation, IReceipt, IWebhookPayload } from "../models/types";
import { ReceiptGenerator } from "../ReceiptGenerator";
import { OperationRepository } from "./OperationRepository";


export class WebhookService {
  constructor(
    private readonly idempotencyStore: IdempotencyStore,
    private readonly receiptGenerator: ReceiptGenerator,
    private readonly operationRepository: OperationRepository
  ) {}

  public async processEvent(event: IWebhookPayload): Promise<{ operation: IOperation; receipt: IReceipt | null }> {
    // 1. Verificar idempotencia
    const alreadyProcessed = await this.idempotencyStore.check(event.event_id);
    if (alreadyProcessed) {
      throw new Error('Evento duplicado');
    }

    // 2. Guardar idempotencia
    await this.idempotencyStore.save(event.event_id);

    // 3. Actualizar estado
    const operation = await this.operationRepository.updateStatus(event.transaction_id, event.status);

    // 4. Generar comprobante si finaliza
    let receipt: IReceipt | null = null;
    if (['finished', 'completed', 'rejected'].includes(event.status)) {
      receipt = this.receiptGenerator.generate({
        transaction_id: event.transaction_id,
        amount: event.amount,
        fees: event.fees,
        final_status: event.status,
        timestamp: new Date().toISOString(),
        reference: `REF-${event.transaction_id}-${Date.now()}`
      });
    }

    return { operation, receipt };
  }
}
