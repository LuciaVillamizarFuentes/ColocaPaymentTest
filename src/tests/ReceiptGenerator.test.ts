import { IReceipt } from "../domain/models/types";
import { ReceiptGenerator } from "../domain/ReceiptGenerator";



describe('ReceiptGenerator', () => {
  const generator = new ReceiptGenerator();

  it('debe generar un recibo válido', () => {
    const data: IReceipt = {
      transaction_id: 'tx123',
      amount: 100,
      fees: 5,
      final_status: 'finished',
      timestamp: '2025-08-11T12:00:00Z',
      reference: 'REF-tx123'
    };

    const receipt = generator.generate(data);
    expect(receipt).toEqual(data);
  });
});
