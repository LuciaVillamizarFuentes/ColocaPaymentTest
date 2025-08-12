import { Request, Response } from 'express';
import { signToken } from '../infra/jwt';
import { store } from '../infra/inMemoryStore';

type LoginReq = {
  cpfcnpj: string;
  conta: string;
  password: string;
  cod_operador: string;
};

export const login = async (req: Request, res: Response) => {
  const { cpfcnpj, conta, password, cod_operador } = req.body as LoginReq;

  if (!cpfcnpj || !conta || !password || !cod_operador) {
    return res.status(400).json({ error: 'BAD_REQUEST', message: 'Missing login fields' });
  }

  const account = store.getAccountByConta?.(conta) || Array.from((store as any).accounts.values()).find((a: any) => a.conta === conta);

  const validPassword = password === '1234'; // solo para demo
  if (!account || !validPassword) {
    return res.status(401).json({ error: 'UNAUTHORIZED', message: 'Invalid credentials' });
  }

  const payload = {
    cpfcnpj,
    conta,
    cod_operador,
  };

  const token = signToken(payload);
  res.json({ token, expiresIn: 60 * 60 });
};
