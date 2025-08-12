
import { Account, AccountStatus, AccountType, nowIso } from '../domain/models/accounts';

/**
 * Representa una operación financiera en memoria (idempotente: se usa transactionId como clave).
 */
export interface Operation {
  transactionId: string;
  originAccountId: string;
  destinationAccountId: string;
  amount: number;
  currency: string;
  status: 'PENDING' | 'COMPLETED' | 'FAILED';
  reference?: string;
  fees?: number;
  metadata?: any;
  createdAt: string;
  updatedAt: string;
}

/**
 * Repositorio en memoria para cuentas y operaciones.
 * - Permite substitución por una base de datos real sin cambiar la lógica de negocio.
 * - Semilla de datos para pruebas (MASTER-001, SUB-001, SUB-002).
 */
class InMemoryStore {
  // Almacenes en memoria
  public accounts: Map<string, Account> = new Map();
  public operations: Map<string, Operation> = new Map();
  

  private static instance: InMemoryStore;

  private constructor() {}

  // Singleton helper
  public static getInstance(): InMemoryStore {
    if (!InMemoryStore.instance) {
      InMemoryStore.instance = new InMemoryStore();
      InMemoryStore.instance.seed();
    }
    return InMemoryStore.instance;
  }

  private seed() {
    const master: Account = {
      id: 'MASTER-001',
      type: AccountType.MASTER,
      numericId: 1,
      conta: '1000-1',
      status: AccountStatus.ACTIVE,
      name: 'Master Account 001',
      permissions: ['INITIATE_TRANSFER'],
      createdAt: nowIso(),
      updatedAt: nowIso(),
    };

    const sub1: Account = {
      id: 'SUB-001',
      type: AccountType.SUB,
      masterId: master.id,
      numericId: 2,
      conta: '18257-1',
      status: AccountStatus.ACTIVE,
      name: 'Sub Account 001',
      permissions: ['INITIATE_TRANSFER'],
      createdAt: nowIso(),
      updatedAt: nowIso(),
    };

    const sub2: Account = {
      id: 'SUB-002',
      type: AccountType.SUB,
      masterId: master.id,
      numericId: 3,
      conta: '18258-1',
      status: AccountStatus.BLOCKED,
      name: 'Sub Account 002',
      permissions: ['INITIATE_TRANSFER'],
      createdAt: nowIso(),
      updatedAt: nowIso(),
    };

    this.accounts.set(master.id, master);
    this.accounts.set(sub1.id, sub1);
    this.accounts.set(sub2.id, sub2);
  }

  public getAccount(id: string): Account | undefined {
    return this.accounts.get(id);
  }

  public getAccountByNumericId(n: number): Account | undefined {
    for (const a of this.accounts.values()) {
      if ((a as any).numericId === n) return a;
    }
    return undefined;
  }

  public getAccountByConta(conta: string): Account | undefined {
    for (const a of this.accounts.values()) {
      if ((a as any).conta === conta) return a;
    }
    return undefined;
  }

  public addOrUpdateAccount(account: Account) {
    account.updatedAt = nowIso();
    this.accounts.set(account.id, account);
  }

  public getOperation(txId: string): Operation | undefined {
    return this.operations.get(txId);
  }

  public upsertOperation(op: Operation) {
    this.operations.set(op.transactionId, op);
  }

  public getAllOperations(): Operation[] {
    return Array.from(this.operations.values());
  }
}

export const store = InMemoryStore.getInstance();
