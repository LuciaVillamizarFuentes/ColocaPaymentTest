import jwt from 'jsonwebtoken';
import { signToken, verifyToken, JWT_SECRET, JwtPayload } from '../infra/jwt';

describe('JWT Utils', () => {
  const payload: JwtPayload = {
    cpfcnpj: '12345678901',
    conta: '001',
    cod_operador: 'OP01',
    accountId: 'abc123'
  };

  describe('signToken', () => {
    it('debe generar un JWT válido con el payload correcto', () => {
      const token = signToken(payload);
      expect(typeof token).toBe('string');

      const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;
      expect(decoded.cpfcnpj).toBe(payload.cpfcnpj);
      expect(decoded.conta).toBe(payload.conta);
      expect(decoded.accountId).toBe(payload.accountId);
    });
  });

  describe('verifyToken', () => {
    it('debe devolver el payload si el token es válido', () => {
      const token = signToken(payload);
      const decoded = verifyToken(token);
      expect(decoded).toMatchObject(payload);
    });

    it('debe devolver null si el token es inválido', () => {
      const decoded = verifyToken('token_invalido');
      expect(decoded).toBeNull();
    });

    it('debe devolver null si el token ha expirado', () => {
      const expiredToken = jwt.sign(payload, JWT_SECRET, { expiresIn: '-1s' });
      const decoded = verifyToken(expiredToken);
      expect(decoded).toBeNull();
    });
  });
});
