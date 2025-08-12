import { BankClient, BankTransferRequest, BankTransferResponse } from '../ports/bankClient';

export class MockBankClient implements BankClient {
  async initiateTransfer(req: BankTransferRequest): Promise<BankTransferResponse> {
    await new Promise((resolve) => setTimeout(resolve, 50));

    if (req.amount > 1000) {
      return {
        success: false,
        finalStatus: 'FAILED',
        error: 'TRANSACTION_LIMIT_EXCEEDED',
      };
    }

    return {
      success: true,
      finalStatus: 'COMPLETED',
      reference: `REF-${req.transactionId}`,
      fees: Math.round(req.amount * 0.002 * 100) / 100,
    };
  }
}
