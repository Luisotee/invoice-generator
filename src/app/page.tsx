"use client";

import { useState } from "react";
import { InvoiceForm } from "@/components/invoice-form";
import { useLocalStorage } from "@/hooks/use-local-storage";
import type { InvoiceData, LineItem } from "@/types/invoice";

interface SavedDefaults {
  currency: string;
  from: string;
  billTo: string;
  lineItems: LineItem[];
  bankDetails: string;
  notes: string;
}

const emptyDefaults: SavedDefaults = {
  currency: "$",
  from: "",
  billTo: "",
  lineItems: [{ description: "", unitCost: 0, quantity: 1 }],
  bankDetails: "",
  notes: "",
};

function getNextCounter(): number {
  try {
    const stored = localStorage.getItem("invoice-counter");
    return stored ? Number(stored) : 1;
  } catch {
    return 1;
  }
}

function formatInvoiceNumber(counter: number): string {
  const date = new Date().toISOString().split("T")[0];
  return `INV-${counter}_${date}`;
}

export default function Home() {
  const [savedDefaults, saveDefaults] = useLocalStorage<SavedDefaults>(
    "invoice-defaults",
    emptyDefaults
  );
  const [invoiceNumber, setInvoiceNumber] = useState(
    () => formatInvoiceNumber(getNextCounter())
  );

  const handleSubmit = async (data: InvoiceData) => {
    const nextCounter = getNextCounter() + 1;
    localStorage.setItem("invoice-counter", String(nextCounter));
    setInvoiceNumber(formatInvoiceNumber(nextCounter));
    saveDefaults({
      currency: data.currency,
      from: data.from,
      billTo: data.billTo,
      lineItems: data.lineItems,
      bankDetails: data.bankDetails,
      notes: data.notes,
    });

    const { pdf } = await import("@react-pdf/renderer");
    const { InvoicePDF } = await import("@/components/invoice-pdf");

    const blob = await pdf(<InvoicePDF data={data} />).toBlob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `invoice-${data.invoiceNumber || "draft"}.pdf`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 print:hidden">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">
            Invoice Generator
            <span className="inline-block w-2 h-2 rounded-full bg-[oklch(0.75_0.15_75)] ml-1 align-super" />
          </h1>
          <p className="text-muted-foreground mt-3 text-sm tracking-wide">
            Create professional invoices in seconds
          </p>
        </div>

        <InvoiceForm
          onSubmit={handleSubmit}
          invoiceNumber={invoiceNumber}
          savedDefaults={savedDefaults}
        />
      </div>
    </main>
  );
}
