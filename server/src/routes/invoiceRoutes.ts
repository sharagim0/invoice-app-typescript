import { Router } from 'express';
import { listInvoices, createInvoice, updateInvoice, deleteInvoice } from '../controllers/invoiceController';

export const invoiceRouter = Router();

invoiceRouter.get('/', listInvoices);
invoiceRouter.post('/', createInvoice);
invoiceRouter.put('/:id', updateInvoice);
invoiceRouter.delete('/:id', deleteInvoice);


