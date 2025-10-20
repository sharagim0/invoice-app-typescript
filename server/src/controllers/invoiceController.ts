import { Request, Response } from 'express';
import { z } from 'zod';
import { InvoiceModel } from '../models/Invoice';

const invoiceSchema = z.object({
  clientName: z.string().min(1),
  clientEmail: z.string().email(),
  amount: z.number().nonnegative(),
  status: z.enum(['paid', 'pending', 'cancelled']),
  dueDate: z.string().datetime()
});

export async function listInvoices(req: Request, res: Response) {
  try {
    const { status } = req.query as { status?: string };
    const filter = status ? { status } : {};
    const invoices = await InvoiceModel.find(filter).sort({ createdAt: -1 }).lean();
    res.json(
      invoices.map((i) => ({
        id: i._id.toString(),
        clientName: i.clientName,
        clientEmail: i.clientEmail,
        amount: i.amount,
        status: i.status,
        dueDate: i.dueDate.toISOString(),
        createdAt: i.createdAt?.toISOString(),
        updatedAt: i.updatedAt?.toISOString()
      }))
    );
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch invoices' });
  }
}

export async function createInvoice(req: Request, res: Response) {
  try {
    const parsed = invoiceSchema.parse(req.body);
    const created = await InvoiceModel.create({ ...parsed, dueDate: new Date(parsed.dueDate) });
    res.status(201).json({ id: created._id.toString() });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ message: 'Validation error', errors: err.flatten() });
    }
    res.status(500).json({ message: 'Failed to create invoice' });
  }
}

export async function updateInvoice(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const parsed = invoiceSchema.partial().parse(req.body);
    const update: any = { ...parsed };
    if (parsed.dueDate) update.dueDate = new Date(parsed.dueDate);

    const updated = await InvoiceModel.findByIdAndUpdate(id, update, { new: true });
    if (!updated) return res.status(404).json({ message: 'Invoice not found' });
    res.json({ message: 'Updated' });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ message: 'Validation error', errors: err.flatten() });
    }
    res.status(500).json({ message: 'Failed to update invoice' });
  }
}

export async function deleteInvoice(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const deleted = await InvoiceModel.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: 'Invoice not found' });
    res.json({ message: 'Deleted' });
  } catch {
    res.status(500).json({ message: 'Failed to delete invoice' });
  }
}


