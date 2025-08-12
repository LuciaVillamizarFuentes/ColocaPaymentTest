export interface IWebhookPayload {
    event_id: string;
    transaction_id: string;
    status: 'in_progress' | 'finished' | 'completed' | 'rejected' | string;
    amount: number;
    fees: number;
    timestamp: string;
    type: string;
  }
  
  export interface IReceipt {
    transaction_id: string;
    amount: number;
    fees: number;
    final_status: string;
    timestamp: string;
    reference: string;
  }
  
  export interface IOperation {
    transaction_id: string;
    status: string;
    updated_at: string;
  }
  