export type InvoiceStatus = 'paid' | 'pending' | 'cancelled';

export interface Invoice {
  id: string; // stringified ObjectId
  clientName: string;
  clientEmail: string;
  amount: number;
  status: InvoiceStatus;
  dueDate: string; // ISO date string
  createdAt?: string;
  updatedAt?: string;
}


