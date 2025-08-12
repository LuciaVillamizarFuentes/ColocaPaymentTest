import { Request, Response } from 'express';
import { OperationService } from '../domain/services/operationService';

const operationService = new OperationService();

type AuthenticatedReq = Request & { user?: any };

export const initiateOperation = async (req: AuthenticatedReq, res: Response) => {
  const user = req.user;
  
  if (!user) {
    return res.status(401).json({ error: 'UNAUTHORIZED' });
  }
  const payload = req.body;

  try {
    const result = await operationService.initiateOperation(payload, user);
    return res.status(200).json({ transactionId: result.transactionId, status: result.status, reference: result.reference, fees: result.fees, createdAt: result.createdAt, updatedAt: result.updatedAt });
  } catch (err: any) {
    const msg = err?.message ?? 'Operation error';
    if (typeof msg === 'string' && msg.startsWith('VALIDATION_ERROR')) {
      return res.status(400).json({ error: 'BAD_REQUEST', message: msg });
    }
    if (typeof msg === 'string' && msg.startsWith('FORBIDDEN')) {
      return res.status(403).json({ error: 'FORBIDDEN', message: msg });
    }
    return res.status(500).json({ error: 'INTERNAL_ERROR', message: msg });
  }
};
