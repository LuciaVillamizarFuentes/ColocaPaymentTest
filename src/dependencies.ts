import { WebhookService } from './domain/services/webhookService';
import { PayloadSanitizer } from './middleware/sanitizePayload';
import { IdempotencyStore } from './infra/IdempotencyStore';
import { ReceiptGenerator } from './domain/ReceiptGenerator';
import { OperationRepository } from './domain/services/OperationRepository';
import { WebhookController } from './controllers/webhookController';

const idempotencyStore = new IdempotencyStore();
const receiptGenerator = new ReceiptGenerator();
const operationRepository = new OperationRepository();

const webhookService = new WebhookService(
  idempotencyStore,
  receiptGenerator,
  operationRepository 
);

const payloadSanitizer = new PayloadSanitizer();

export const webhookController = new WebhookController(webhookService, payloadSanitizer);
