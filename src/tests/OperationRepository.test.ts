import { OperationRepository } from "../domain/services/OperationRepository";

describe('OperationRepository', () => {
  let repo: OperationRepository;

  beforeEach(() => {
    repo = new OperationRepository();
  });

  it('debe crear nueva operación si no existe', async () => {
    const op = await repo.updateStatus('tx1', 'in_progress');
    expect(op.transaction_id).toBe('tx1');
    expect(op.status).toBe('in_progress');
  });

  it('debe actualizar operación existente', async () => {
    await repo.updateStatus('tx1', 'in_progress');
    const updated = await repo.updateStatus('tx1', 'finished');
    expect(updated.status).toBe('finished');
  });
});
