// src/adapters/mockBankClient.ts
import { BankClient } from '../ports/banckClient';

export class MockBankClient implements BankClient {
  async initiateTransfer(op: {
    transactionId: string;
    originAccountId: string;
    destinationAccountId: string;
    amount: number;
    currency: string;
    metadata?: any;
  }): Promise<{ success: boolean; reference?: string; fees?: number; finalStatus?: 'COMPLETED' | 'FAILED'; error?: string; }> {
    await new Promise((resolve) => setTimeout(resolve, 50));

    if (op.amount > 1000) {
      return {
        success: false,
        finalStatus: 'FAILED',
        error: 'TRANSACTION_LIMIT_EXCEEDED',
      };
    }

    return {
      success: true,
      finalStatus: 'COMPLETED',
      reference: `REF-${op.transactionId}`,
      fees: Math.round(op.amount * 0.002 * 100) / 100, 
    };
  }
}
