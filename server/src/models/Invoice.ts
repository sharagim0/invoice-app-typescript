import mongoose, { Schema, InferSchemaType } from 'mongoose';

const invoiceSchema = new Schema(
  {
    clientName: { type: String, required: true, trim: true },
    clientEmail: { type: String, required: true, lowercase: true, trim: true },
    amount: { type: Number, required: true, min: 0 },
    status: { type: String, enum: ['paid', 'pending', 'cancelled'], required: true },
    dueDate: { type: Date, required: true }
  },
  { timestamps: true }
);

export type InvoiceDocument = InferSchemaType<typeof invoiceSchema> & { _id: mongoose.Types.ObjectId };

export const InvoiceModel = mongoose.model('Invoice', invoiceSchema);


