export type BankTransferRequest = {
    transactionId: string;
    originAccountId: string;
    destinationAccountId: string;
    amount: number;
    currency: string;
    metadata?: any;
  };
  
  export type BankTransferResponse = {
    success: boolean;
    reference?: string;
    fees?: number;
    finalStatus?: 'COMPLETED' | 'FAILED';
    error?: string;
  };
  
  export class BankError extends Error {
    public code: 'TRANSIENT' | 'PERMANENT';
    constructor(message: string, code: 'TRANSIENT' | 'PERMANENT' = 'TRANSIENT') {
      super(message);
      this.name = 'BankError';
      this.code = code;
    }
  }
  
  export interface BankClient {
    initiateTransfer(req: BankTransferRequest): Promise<BankTransferResponse>;
  }
  