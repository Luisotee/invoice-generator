"use client";

import { useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { Trash2, Plus, Download } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";
import type { InvoiceData, LineItem } from "@/types/invoice";
import { getCurrencyCode } from "@/lib/currency";

interface SavedDefaults {
  currency: string;
  from: string;
  billTo: string;
  lineItems: LineItem[];
  bankDetails: string;
  notes: string;
}

interface InvoiceFormProps {
  onSubmit: (data: InvoiceData) => void;
  invoiceNumber: string;
  savedDefaults: SavedDefaults;
}

const emptyLine = { description: "", unitCost: 0, quantity: 1 };

const currencies = [
  { symbol: "$", label: "$ USD" },
  { symbol: "€", label: "€ EUR" },
  { symbol: "£", label: "£ GBP" },
  { symbol: "¥", label: "¥ JPY" },
  { symbol: "¥", label: "¥ CNY" },
  { symbol: "₹", label: "₹ INR" },
  { symbol: "CHF ", label: "CHF" },
  { symbol: "A$", label: "A$ AUD" },
  { symbol: "C$", label: "C$ CAD" },
  { symbol: "R$", label: "R$ BRL" },
  { symbol: "₩", label: "₩ KRW" },
  { symbol: "₽", label: "₽ RUB" },
  { symbol: "R ", label: "R ZAR" },
  { symbol: "kr ", label: "kr SEK/NOK/DKK" },
  { symbol: "zł", label: "zł PLN" },
  { symbol: "₺", label: "₺ TRY" },
  { symbol: "฿", label: "฿ THB" },
  { symbol: "₱", label: "₱ PHP" },
  { symbol: "RM ", label: "RM MYR" },
  { symbol: "S$", label: "S$ SGD" },
  { symbol: "NZ$", label: "NZ$ NZD" },
  { symbol: "Mex$", label: "Mex$ MXN" },
  { symbol: "AED ", label: "AED" },
  { symbol: "SAR ", label: "SAR" },
];

function today() {
  return new Date().toISOString().split("T")[0];
}

function dueIn30() {
  const d = new Date();
  d.setDate(d.getDate() + 30);
  return d.toISOString().split("T")[0];
}

const selectClass =
  "h-10 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30 cursor-pointer";

export function InvoiceForm({
  onSubmit,
  invoiceNumber,
  savedDefaults,
}: InvoiceFormProps) {
  const { register, control, handleSubmit, watch, reset } =
    useForm<InvoiceData>({
      defaultValues: {
        invoiceNumber,
        invoiceDate: today(),
        dueDate: dueIn30(),
        currency: savedDefaults.currency,
        from: savedDefaults.from,
        billTo: savedDefaults.billTo,
        lineItems: savedDefaults.lineItems.length > 0 ? savedDefaults.lineItems : [{ ...emptyLine }],
        bankDetails: savedDefaults.bankDetails,
        notes: savedDefaults.notes,
      },
    });

  useEffect(() => {
    reset({
      invoiceNumber,
      invoiceDate: today(),
      dueDate: dueIn30(),
      currency: savedDefaults.currency,
      from: savedDefaults.from,
      billTo: savedDefaults.billTo,
      lineItems: savedDefaults.lineItems.length > 0 ? savedDefaults.lineItems : [{ ...emptyLine }],
      bankDetails: savedDefaults.bankDetails,
      notes: savedDefaults.notes,
    });
  }, [savedDefaults, reset, invoiceNumber]);

  const { fields, append, remove } = useFieldArray({
    control,
    name: "lineItems",
  });

  const lineItems = watch("lineItems");
  const currency = watch("currency");
  const subtotal = lineItems.reduce(
    (sum, item) => sum + (Number(item.unitCost) || 0) * (Number(item.quantity) || 0),
    0
  );

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-8 print:hidden"
    >
      {/* Invoice Details */}
      <section className="glass-card">
        <h2 className="section-label">Invoice Details</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="invoiceNumber" className="text-xs text-muted-foreground">
              Invoice Number
            </Label>
            <Input
              id="invoiceNumber"
              value={invoiceNumber}
              readOnly
              className="h-10 opacity-70"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="invoiceDate" className="text-xs text-muted-foreground">
              Invoice Date
            </Label>
            <Input
              id="invoiceDate"
              type="date"
              className="h-10"
              {...register("invoiceDate", { required: true })}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="dueDate" className="text-xs text-muted-foreground">
              Due Date
            </Label>
            <Input
              id="dueDate"
              type="date"
              className="h-10"
              {...register("dueDate", { required: true })}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="currency" className="text-xs text-muted-foreground">
              Currency
            </Label>
            <select
              id="currency"
              className={selectClass}
              {...register("currency")}
            >
              {currencies.map((c) => (
                <option key={c.label} value={c.symbol} className="bg-[oklch(0.16_0.005_60)] text-foreground">
                  {c.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* From & Bill To */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="glass-card">
          <h2 className="section-label">From</h2>
          <Textarea
            placeholder={"Acme Inc.\n123 Main St, City, Country\nemail@example.com\n+1 234 567 890"}
            rows={5}
            className="resize-none"
            {...register("from", { required: true })}
          />
        </section>
        <section className="glass-card">
          <h2 className="section-label">Bill To</h2>
          <Textarea
            placeholder={"Client Corp.\n456 Oak Ave, Town, Country\nclient@example.com\n+1 987 654 321"}
            rows={5}
            className="resize-none"
            {...register("billTo", { required: true })}
          />
        </section>
      </div>

      {/* Line Items */}
      <section className="glass-card">
        <h2 className="section-label">Line Items</h2>
        <Table>
          <TableHeader>
            <TableRow className="border-b-border/50">
              <TableHead className="w-[40%] text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Description
              </TableHead>
              <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Unit Cost
              </TableHead>
              <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Qty
              </TableHead>
              <TableHead className="text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Amount
              </TableHead>
              <TableHead className="w-10" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {fields.map((field, index) => {
              const unitCost = Number(lineItems[index]?.unitCost) || 0;
              const quantity = Number(lineItems[index]?.quantity) || 0;
              const amount = unitCost * quantity;
              return (
                <TableRow key={field.id}>
                  <TableCell className="pr-3">
                    <Input
                      placeholder="Service description"
                      className="h-10"
                      {...register(`lineItems.${index}.description`)}
                    />
                  </TableCell>
                  <TableCell className="pr-3">
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      className="h-10 w-28"
                      {...register(`lineItems.${index}.unitCost`, {
                        valueAsNumber: true,
                      })}
                    />
                  </TableCell>
                  <TableCell className="pr-3">
                    <Input
                      type="number"
                      min="1"
                      className="h-10 w-20"
                      {...register(`lineItems.${index}.quantity`, {
                        valueAsNumber: true,
                      })}
                    />
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm font-medium text-foreground">
                    {currency}{amount.toFixed(2)}
                  </TableCell>
                  <TableCell className="pl-2">
                    {fields.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-xs"
                        onClick={() => remove(index)}
                        className="text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="size-3.5" />
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>

        {/* Totals */}
        <div className="flex justify-end mt-4 mb-4">
          <div className="w-56 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-mono font-medium">{currency}{subtotal.toFixed(2)}</span>
            </div>
            <div className="border-t border-border pt-2 flex justify-between">
              <span className="text-base font-semibold">Total</span>
              <span className="text-base font-bold font-mono text-primary">
                {currency}{subtotal.toFixed(2)} {getCurrencyCode(currency)}
              </span>
            </div>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={() => append({ ...emptyLine })}
          className="mt-2 border-dashed"
        >
          <Plus className="size-4" />
          Add Line Item
        </Button>
      </section>

      {/* Bank Details & Notes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="glass-card">
          <h2 className="section-label">Bank Details</h2>
          <Textarea
            placeholder="Bank name, account number, routing number..."
            rows={4}
            className="resize-none"
            {...register("bankDetails")}
          />
        </section>
        <section className="glass-card">
          <h2 className="section-label">Notes</h2>
          <Textarea
            placeholder="Payment is due within 30 days..."
            rows={4}
            className="resize-none"
            {...register("notes")}
          />
        </section>
      </div>

      {/* Submit */}
      <Button
        type="submit"
        size="lg"
        className="w-full py-3.5 text-sm font-semibold rounded-xl bg-gradient-to-r from-[oklch(0.72_0.15_70)] to-[oklch(0.68_0.16_55)] text-[oklch(0.12_0.01_60)] hover:brightness-110 shadow-lg shadow-[oklch(0.75_0.15_75/20%)]"
      >
        <Download className="size-4" />
        Generate & Download PDF
      </Button>
    </form>
  );
}
