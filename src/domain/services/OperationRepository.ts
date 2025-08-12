import { IOperation } from "../models/types";

export class OperationRepository {
  private operations: Map<string, IOperation> = new Map();

  public async updateStatus(transactionId: string, status: string): Promise<IOperation> {
    const existing: IOperation = this.operations.get(transactionId) || {
      transaction_id: transactionId,
      status,
      updated_at: new Date().toISOString()
    };
    existing.status = status;
    existing.updated_at = new Date().toISOString();
    this.operations.set(transactionId, existing);
    return existing;
  }
}
