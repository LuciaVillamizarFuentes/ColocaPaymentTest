import jwt from 'jsonwebtoken';

export const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret';
export const JWT_EXPIRATION = process.env.JWT_EXPIRATION || '1h';

export interface JwtPayload {
  cpfcnpj: string;
  conta?: string;
  cod_operador?: string;
  accountId?: string;
}

export const signToken = (payload: JwtPayload, expiresIn: string = JWT_EXPIRATION) => {
  return jwt.sign(payload, JWT_SECRET);
};

export const verifyToken = (token: string): JwtPayload | null => {
  try {
    const decoded = jwt.verify(token, JWT_SECRET, { algorithms: ['HS256'] }) as JwtPayload;
    return decoded;
  } catch {
    return null;
  }
};
