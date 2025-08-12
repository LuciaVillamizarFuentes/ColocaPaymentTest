import { store } from '../../infra/inMemoryStore';
import { Account, AccountType } from '../../domain/models/accounts';
import { BankClient } from '../../ports/banckClient';
import { MockBankClient } from '../../adapters/mockBanckClient';

export class OperationService {
  private bankClient: BankClient;

  constructor(bankClient?: BankClient) {
    this.bankClient = bankClient ?? new MockBankClient();
  }

  private validatePayload(payload: any) {
    const required = ['transactionId', 'originAccount', 'destinationAccount', 'amount', 'currency'];
    const missing = required.filter((k) => payload[k] === undefined || payload[k] === null || payload[k] === '');
    if (missing.length > 0) {
      throw new Error(`VALIDATION_ERROR: Missing fields: ${missing.join(', ')}`);
    }
    if (typeof payload.amount !== 'number' || payload.amount <= 0) {
      throw new Error('VALIDATION_ERROR: amount must be a positive number');
    }
    const allowedCurrencies = ['USD', 'EUR', 'GBP'];
    if (!allowedCurrencies.includes(payload.currency)) {
      throw new Error(`VALIDATION_ERROR: currency not supported`);
    }
  }

  private hasPermission(user: Account, originAccount: Account | undefined): boolean {
    if (!originAccount) return false;
    if (user.type === AccountType.MASTER) {
      if (originAccount.type === AccountType.MASTER) {
        return originAccount.id === user.id;
      } else {
        return originAccount.masterId === user.id;
      }
    } else {
      return originAccount.id === user.id;
    }
  }

  public async initiateOperation(payload: any, user: Account) {
    this.validatePayload(payload);

    const existing = store.getOperation(payload.transactionId);
    if (existing) {
      return existing;
    }

    const originAccount = store.getAccount(payload.originAccount);
    const destinationAccount = store.getAccount(payload.destinationAccount);

    if (!originAccount || !destinationAccount) {
      throw new Error('VALIDATION_ERROR: origin or destination account not found');
    }

    if (!this.hasPermission(user, originAccount)) {
      throw new Error('FORBIDDEN: insufficient permissions for origin account');
    }

    const now = new Date().toISOString();
    const op = {
      transactionId: payload.transactionId,
      originAccountId: originAccount.id,
      destinationAccountId: destinationAccount.id,
      amount: payload.amount,
      currency: payload.currency,
      status: 'PENDING' as const,
      metadata: payload.metadata || {},
      createdAt: now,
      updatedAt: now,
    };

    store.upsertOperation(op);

    try {
      const bankRes = await this.bankClient.initiateTransfer({
        transactionId: op.transactionId,
        originAccountId: op.originAccountId,
        destinationAccountId: op.destinationAccountId,
        amount: op.amount,
        currency: op.currency,
        metadata: op.metadata,
      });

      const updated: any = {
        ...op,
        status: bankRes.finalStatus ?? (bankRes.success ? 'COMPLETED' : 'FAILED'),
        reference: bankRes.reference,
        fees: bankRes.fees,
        updatedAt: new Date().toISOString(),
      };

      store.upsertOperation(updated);
      return updated;
    } catch (e: any) {
      const updated: any = {
        ...op,
        status: 'FAILED',
        updatedAt: new Date().toISOString(),
        metadata: { ...op.metadata, error: e?.message || 'UNKNOWN_ERROR' },
      };
      store.upsertOperation(updated);
      throw new Error(`OPERATION_ERROR: ${e?.message ?? 'Unknown error'}`);
    }
  }
}
