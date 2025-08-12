import { IWebhookPayload } from "../domain/models/types";
import { PayloadSanitizer } from "../middleware/sanitizePayload";



describe('PayloadSanitizer', () => {
  const sanitizer = new PayloadSanitizer();

  it('debe sanitizar payload válido', () => {
    const payload: IWebhookPayload = {
      event_id: 'evt123',
      transaction_id: 'tx123',
      status: 'in_progress',
      amount: 100,
      fees: 5,
      timestamp: '2025-08-11T12:00:00Z',
      type: 'payment'
    };

    const result = sanitizer.sanitize(payload);
    expect(result).toEqual(payload);
  });

  it('debe lanzar error si falta un campo obligatorio', () => {
    const payload = { transaction_id: 'tx123' };
    expect(() => sanitizer.sanitize(payload)).toThrow('Faltan campos obligatorios');
  });

  it('debe limpiar caracteres peligrosos', () => {
    const payload = {
      event_id: '<script>hack</script>',
      transaction_id: 'tx123',
      status: 'in_progress',
      amount: 100,
      fees: 5,
      timestamp: '2025-08-11T12:00:00Z',
      type: 'payment'
    };
    const result = sanitizer.sanitize(payload);
    expect(result.event_id).not.toContain('<');
    expect(result.event_id).not.toContain('>');
  });
});
