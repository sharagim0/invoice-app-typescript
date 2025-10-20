export type InvoiceStatus = 'paid' | 'pending' | 'cancelled';

export interface Invoice {
  id: string;
  clientName: string;
  clientEmail: string;
  amount: number;
  status: InvoiceStatus;
  dueDate: string; // ISO
  createdAt?: string;
  updatedAt?: string;
}

export interface InvoiceInput {
  clientName: string;
  clientEmail: string;
  amount: number;
  status: InvoiceStatus;
  dueDate: string; // ISO
}


