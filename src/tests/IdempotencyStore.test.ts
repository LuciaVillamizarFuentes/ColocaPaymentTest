import { IdempotencyStore } from "../infra/IdempotencyStore";

describe('IdempotencyStore', () => {
  let store: IdempotencyStore;

  beforeEach(() => {
    store = new IdempotencyStore();
  });

  it('debe guardar y detectar evento procesado', async () => {
    await store.save('evt1');
    expect(await store.check('evt1')).toBe(true);
  });

  it('debe devolver false para evento no procesado', async () => {
    expect(await store.check('evt999')).toBe(false);
  });
});
