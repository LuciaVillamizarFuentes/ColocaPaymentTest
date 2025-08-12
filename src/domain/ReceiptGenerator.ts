import { IReceipt } from "./models/types";

export class ReceiptGenerator {
  public generate(data: IReceipt): IReceipt {
    return { ...data };
  }
}
