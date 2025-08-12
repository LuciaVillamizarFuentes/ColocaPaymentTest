import { BankClient, BankTransferRequest, BankTransferResponse } from '../ports/bankClient';

/**
 * Implementación real (placeholder).
 * Sustituye con fetch/axios para llamar a la API bancaria.
 */
export class HttpBankClient implements BankClient {
  async initiateTransfer(req: BankTransferRequest): Promise<BankTransferResponse> {
    // TODO: implementar integración real
    throw new Error('HttpBankClient not implemented');
  }
}
