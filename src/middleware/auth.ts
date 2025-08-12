import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../infra/jwt';
import { store } from '../infra/inMemoryStore';
import { Account, AccountStatus, AccountType } from '../domain/models/accounts';

interface AuthenticatedReq extends Request {
  user?: Account;
}

export const authMiddleware = (req: AuthenticatedReq, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  if (!authHeader) return res.status(401).json({ error: 'UNAUTHORIZED', message: 'Missing Authorization header' });

  const parts = String(authHeader).split(' ');
  if (parts.length !== 2 || parts[0].toLowerCase() !== 'bearer') {
    return res.status(401).json({ error: 'UNAUTHORIZED', message: 'Invalid Authorization header format' });
  }

  const token = parts[1];
  const payload = verifyToken(token);

  if (!payload) {
    return res.status(401).json({ error: 'UNAUTHORIZED', message: 'Invalid or expired token' });
  }

  let account: Account | undefined;
  if (payload.accountId) {
    account = store.getAccount(payload.accountId);
  }
  if (!account) {
    account = Array.from(store['accounts'].values()).find((a: any) => a.conta === payload.conta);
  }

  if (!account) {
    return res.status(401).json({ error: 'UNAUTHORIZED', message: 'Account not found' });
  }
  
  if (account.status !== AccountStatus.ACTIVE) {
    return res.status(403).json({ error: 'FORBIDDEN', message: 'Account not active' });
  }

  req.user = account;
  next();
};
