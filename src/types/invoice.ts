export interface LineItem {
  description: string;
  unitCost: number;
  quantity: number;
}

export interface InvoiceData {
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  currency: string;
  from: string;
  billTo: string;
  lineItems: LineItem[];
  bankDetails: string;
  notes: string;
}
