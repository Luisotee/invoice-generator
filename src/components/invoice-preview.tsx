"use client";

import type { InvoiceData } from "@/types/invoice";
import { getCurrencyCode } from "@/lib/currency";

interface InvoicePreviewProps {
  data: InvoiceData;
}

export function InvoicePreview({ data }: InvoicePreviewProps) {
  const subtotal = data.lineItems.reduce(
    (sum, item) => sum + (Number(item.unitCost) || 0) * (Number(item.quantity) || 0),
    0
  );

  return (
    <div className="glass-card max-w-4xl mx-auto shadow-md print:bg-white print:text-black print:shadow-none print:border-none print:p-8 print:rounded-none">
      {/* Header */}
      <div className="flex justify-between items-start mb-10">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground print:text-black">
            INVOICE
          </h1>
          <p className="text-muted-foreground text-sm mt-1 font-mono print:text-gray-500">
            #{data.invoiceNumber}
          </p>
        </div>
        <div className="text-right text-sm space-y-0.5">
          <p className="text-muted-foreground">
            <span className="text-xs uppercase tracking-wider font-semibold">Date</span>
            <br />
            <span className="text-foreground font-medium print:text-black">{data.invoiceDate}</span>
          </p>
          <p className="text-muted-foreground mt-2">
            <span className="text-xs uppercase tracking-wider font-semibold">Due</span>
            <br />
            <span className="text-foreground font-medium print:text-black">{data.dueDate}</span>
          </p>
        </div>
      </div>

      <div className="h-px bg-[oklch(1_0.02_75/8%)] mb-8 print:bg-gray-200" />

      {/* From / Bill To */}
      <div className="grid grid-cols-2 gap-8 mb-10">
        <div>
          <h3 className="section-label print:text-gray-500 print:border-gray-300">From</h3>
          <p className="text-sm text-foreground whitespace-pre-line leading-relaxed print:text-black">
            {data.from}
          </p>
        </div>
        <div>
          <h3 className="section-label print:text-gray-500 print:border-gray-300">Bill To</h3>
          <p className="text-sm text-foreground whitespace-pre-line leading-relaxed print:text-black">
            {data.billTo}
          </p>
        </div>
      </div>

      {/* Line Items Table */}
      <table className="w-full mb-8">
        <thead>
          <tr className="border-b-2 border-[oklch(1_0.02_75/10%)] print:border-gray-300">
            <th className="text-left py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider print:text-gray-500">
              Description
            </th>
            <th className="text-right py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider print:text-gray-500">
              Unit Cost
            </th>
            <th className="text-right py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider print:text-gray-500">
              Qty
            </th>
            <th className="text-right py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider print:text-gray-500">
              Amount
            </th>
          </tr>
        </thead>
        <tbody>
          {data.lineItems.map((item, i) => {
            const amount =
              (Number(item.unitCost) || 0) * (Number(item.quantity) || 0);
            return (
              <tr key={i} className="border-b border-[oklch(1_0.02_75/5%)] print:border-gray-100">
                <td className="py-3.5 text-sm text-foreground print:text-black">
                  {item.description}
                </td>
                <td className="py-3.5 text-sm text-foreground text-right font-mono print:text-black">
                  {data.currency}{Number(item.unitCost).toFixed(2)}
                </td>
                <td className="py-3.5 text-sm text-foreground text-right font-mono print:text-black">
                  {item.quantity}
                </td>
                <td className="py-3.5 text-sm text-foreground text-right font-mono font-medium print:text-black">
                  {data.currency}{amount.toFixed(2)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* Totals */}
      <div className="flex justify-end mb-10">
        <div className="w-64 space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground print:text-gray-500">Subtotal</span>
            <span className="font-mono font-medium print:text-black">
              {data.currency}{subtotal.toFixed(2)}
            </span>
          </div>
          <div className="h-px bg-[oklch(1_0.02_75/10%)] print:bg-gray-200" />
          <div className="flex justify-between items-baseline">
            <span className="text-lg font-bold text-foreground print:text-black">Total</span>
            <span className="text-xl font-bold font-mono text-primary print:text-black">
              {data.currency}{subtotal.toFixed(2)} {getCurrencyCode(data.currency)}
            </span>
          </div>
        </div>
      </div>

      {/* Bank Details */}
      {data.bankDetails && (
        <div className="mb-6">
          <h3 className="section-label print:text-gray-500 print:border-gray-300">
            Bank Account Details
          </h3>
          <p className="text-sm text-foreground whitespace-pre-line leading-relaxed print:text-black">
            {data.bankDetails}
          </p>
        </div>
      )}

      {/* Notes */}
      {data.notes && (
        <div className="rounded-lg bg-[oklch(1_0.02_75/3%)] p-5 border border-[oklch(1_0.02_75/5%)] print:bg-gray-50 print:border-gray-200">
          <h3 className="section-label print:text-gray-500 print:border-gray-300">
            Notes / Payment Terms
          </h3>
          <p className="text-sm text-foreground whitespace-pre-line leading-relaxed print:text-black">
            {data.notes}
          </p>
        </div>
      )}
    </div>
  );
}
