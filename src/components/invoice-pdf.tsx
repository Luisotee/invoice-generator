"use client";

import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from "@react-pdf/renderer";
import type { InvoiceData } from "@/types/invoice";
import { getCurrencyCode, currencyCodeMap } from "@/lib/currency";

const styles = StyleSheet.create({
  page: { padding: 40, fontSize: 10, fontFamily: "Helvetica", color: "#1a1a1a" },
  header: { flexDirection: "row", justifyContent: "space-between", marginBottom: 20 },
  title: { fontSize: 28, fontWeight: "bold", color: "#111" },
  invoiceNum: { fontSize: 10, color: "#888", marginTop: 4 },
  metaRight: { textAlign: "right", fontSize: 9, color: "#555" },
  separator: { borderBottomWidth: 1, borderBottomColor: "#e5e5e5", marginBottom: 20 },
  parties: { flexDirection: "row", justifyContent: "space-between", marginBottom: 20 },
  partyBlock: { width: "48%" },
  sectionLabel: {
    fontSize: 8,
    fontWeight: "bold",
    color: "#999",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 4,
  },
  partyName: { fontSize: 11, fontWeight: "bold", marginBottom: 2 },
  partyDetail: { fontSize: 9, color: "#555", marginBottom: 1 },
  tableHeader: {
    flexDirection: "row",
    borderBottomWidth: 2,
    borderBottomColor: "#ddd",
    paddingBottom: 6,
    marginBottom: 4,
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
    paddingVertical: 6,
  },
  colDesc: { width: "45%" },
  colCost: { width: "18%", textAlign: "right" },
  colQty: { width: "12%", textAlign: "right" },
  colAmt: { width: "25%", textAlign: "right" },
  thText: { fontSize: 9, fontWeight: "bold", color: "#555" },
  tdText: { fontSize: 9, color: "#333" },
  totalsContainer: { alignItems: "flex-end", marginTop: 10, marginBottom: 20 },
  totalsBox: { width: 200 },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 4,
  },
  totalLabel: { fontSize: 9, color: "#555" },
  totalValue: { fontSize: 9, fontWeight: "bold" },
  grandTotalLabel: { fontSize: 13, fontWeight: "bold", color: "#111" },
  grandTotalValue: { fontSize: 13, fontWeight: "bold", color: "#111" },
  bankSection: { marginBottom: 14 },
  notesSection: { backgroundColor: "#f9f9f9", padding: 12, borderRadius: 4 },
  noteText: { fontSize: 9, color: "#444", lineHeight: 1.5 },
});

export function InvoicePDF({ data }: { data: InvoiceData }) {
  const subtotal = data.lineItems.reduce(
    (sum, item) => sum + (Number(item.unitCost) || 0) * (Number(item.quantity) || 0),
    0
  );

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>INVOICE</Text>
            <Text style={styles.invoiceNum}>#{data.invoiceNumber}</Text>
          </View>
          <View style={styles.metaRight}>
            <Text>Date: {data.invoiceDate}</Text>
            <Text>Due: {data.dueDate}</Text>
            <Text>Currency: {data.currency.trim()} ({currencyCodeMap[data.currency.trim()] ?? data.currency.trim()})</Text>
          </View>
        </View>

        <View style={styles.separator} />

        {/* From / Bill To */}
        <View style={styles.parties}>
          <View style={styles.partyBlock}>
            <Text style={styles.sectionLabel}>From</Text>
            <Text style={styles.partyDetail}>{data.from}</Text>
          </View>
          <View style={styles.partyBlock}>
            <Text style={styles.sectionLabel}>Bill To</Text>
            <Text style={styles.partyDetail}>{data.billTo}</Text>
          </View>
        </View>

        {/* Table Header */}
        <View style={styles.tableHeader}>
          <View style={styles.colDesc}>
            <Text style={styles.thText}>Description</Text>
          </View>
          <View style={styles.colCost}>
            <Text style={styles.thText}>Unit Cost</Text>
          </View>
          <View style={styles.colQty}>
            <Text style={styles.thText}>Qty</Text>
          </View>
          <View style={styles.colAmt}>
            <Text style={styles.thText}>Amount</Text>
          </View>
        </View>

        {/* Table Rows */}
        {data.lineItems.map((item, i) => {
          const amount = (Number(item.unitCost) || 0) * (Number(item.quantity) || 0);
          return (
            <View key={i} style={styles.tableRow}>
              <View style={styles.colDesc}>
                <Text style={styles.tdText}>{item.description}</Text>
              </View>
              <View style={styles.colCost}>
                <Text style={styles.tdText}>{data.currency}{Number(item.unitCost).toFixed(2)}</Text>
              </View>
              <View style={styles.colQty}>
                <Text style={styles.tdText}>{item.quantity}</Text>
              </View>
              <View style={styles.colAmt}>
                <Text style={styles.tdText}>{data.currency}{amount.toFixed(2)}</Text>
              </View>
            </View>
          );
        })}

        {/* Totals */}
        <View style={styles.totalsContainer}>
          <View style={styles.totalsBox}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Subtotal</Text>
              <Text style={styles.totalValue}>{data.currency}{subtotal.toFixed(2)}</Text>
            </View>
            <View style={styles.separator} />
            <View style={styles.totalRow}>
              <Text style={styles.grandTotalLabel}>Total</Text>
              <Text style={styles.grandTotalValue}>{data.currency}{subtotal.toFixed(2)} {getCurrencyCode(data.currency)}</Text>
            </View>
          </View>
        </View>

        {/* Bank Details */}
        {data.bankDetails ? (
          <View style={styles.bankSection}>
            <Text style={styles.sectionLabel}>Bank Account Details</Text>
            <Text style={styles.noteText}>{data.bankDetails}</Text>
          </View>
        ) : null}

        {/* Notes */}
        {data.notes ? (
          <View style={styles.notesSection}>
            <Text style={styles.sectionLabel}>Notes / Payment Terms</Text>
            <Text style={styles.noteText}>{data.notes}</Text>
          </View>
        ) : null}
      </Page>
    </Document>
  );
}
