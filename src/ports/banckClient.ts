
export interface BankClient {
  initiateTransfer(op: {
    transactionId: string;
    originAccountId: string;
    destinationAccountId: string;
    amount: number;
    currency: string;
    metadata?: any;
  }): Promise<{
    success: boolean;
    reference?: string;
    fees?: number;
    finalStatus?: 'COMPLETED' | 'FAILED';
    error?: string;
  }>;
}
