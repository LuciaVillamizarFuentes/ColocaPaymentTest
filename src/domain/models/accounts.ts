export enum AccountType {
    MASTER = 'MASTER',
    SUB = 'SUB',
  }
  
  export enum AccountStatus {
    ACTIVE = 'ACTIVE',
    BLOCKED = 'BLOCKED',
    PENDING_CLOSURE = 'PENDING_CLOSURE',
    CLOSING = 'CLOSING',
    CLOSED = 'CLOSED',
  }
  
  export interface Account {
    id: string;
    type: AccountType;
    masterId?: string;
    status: AccountStatus;
    name?: string;
    permissions?: string[];
    createdAt: string;
    updatedAt: string;
    numericId?: number;
    conta?: string;
  }
  
  export const nowIso = (): string => new Date().toISOString();
  