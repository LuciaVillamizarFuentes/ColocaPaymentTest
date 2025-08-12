import { Request, Response } from 'express';
import { WebhookService } from '../domain/services/webhookService';
import { PayloadSanitizer } from '../middleware/sanitizePayload';
import { IWebhookPayload } from '../domain/models/types';


export class WebhookController {
  constructor(
    private readonly webhookService: WebhookService,
    private readonly payloadSanitizer: PayloadSanitizer
  ) {}

  public initiateOperationwebHook = async (req: Request, res: Response) => {
    try {
      const payload: IWebhookPayload = this.payloadSanitizer.sanitize(req.body);
      const result = await this.webhookService.processEvent(payload);

      return res.status(200).json({
        success: true,
        message: 'Evento procesado correctamente',
        data: result
      });
    } catch (error: any) {
      console.error('[WebhookController] Error:', error);
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
  };
}
