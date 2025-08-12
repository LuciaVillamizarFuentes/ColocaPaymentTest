import { IWebhookPayload } from "../domain/models/types";

export class PayloadSanitizer {
  private allowedFields: (keyof IWebhookPayload)[] = [
    'event_id', 'transaction_id', 'status', 'amount', 'fees', 'timestamp', 'type'
  ];

  public sanitize(payload: unknown): IWebhookPayload {
    if (typeof payload !== 'object' || !payload) {
      throw new Error('Payload inválido');
    }

    const sanitized: Partial<IWebhookPayload> = {};
    for (const key of this.allowedFields) {
      if ((payload as any)[key] !== undefined) {
        sanitized[key] = typeof (payload as any)[key] === 'string'
          ? (payload as any)[key].replace(/[<>$]/g, '')
          : (payload as any)[key];
      }
    }    

    if (!sanitized.event_id || !sanitized.transaction_id) {
      throw new Error('Faltan campos obligatorios');
    }

    return sanitized as IWebhookPayload;
  }
}
