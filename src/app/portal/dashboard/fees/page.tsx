"use client";

import * as React from "react";
import { Panel, PanelHeader, PageHeading, Badge, StatCard } from "@/components/portal/ui";
import { IconWallet, IconCheck, IconShield, IconClose, IconSparkle } from "@/components/portal/icons";
import { FEE_ITEMS, PAYMENTS, totalFee, formatNaira, formatDate, type Payment } from "@/lib/portal-data";

export default function FeesPage() {
  const [payments, setPayments] = React.useState<Payment[]>(PAYMENTS);
  const [showPay, setShowPay] = React.useState(false);
  const [method, setMethod] = React.useState<Payment["method"]>("Card");
  const [processing, setProcessing] = React.useState(false);
  const [receipt, setReceipt] = React.useState<Payment | null>(null);

  const total = totalFee();
  const paid = payments.filter((p) => p.status === "Successful").reduce((s, p) => s + p.amount, 0);
  const outstanding = Math.max(total - paid, 0);

  const handlePay = () => {
    setProcessing(true);
    window.setTimeout(() => {
      const newPayment: Payment = {
        id: `pay-${Date.now()}`,
        date: new Date().toISOString().slice(0, 10),
        reference: `UNILAG/2025/${Math.floor(1000000 + Math.random() * 9000000)}`,
        amount: outstanding,
        status: "Successful",
        method,
      };
      setPayments((prev) => [newPayment, ...prev]);
      setProcessing(false);
      setShowPay(false);
      setReceipt(newPayment);
    }, 1200);
  };

  return (
    <div>
      <PageHeading
        eyebrow="Finance"
        title="Fees & Payments"
        description="View your fee breakdown, track payments and settle outstanding school fees securely."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total Fees" value={formatNaira(total)} icon={<IconWallet className="h-4 w-4" />} />
        <StatCard
          label="Amount Paid"
          value={formatNaira(paid)}
          hint={`${payments.filter((p) => p.status === "Successful").length} successful payments`}
          icon={<IconCheck className="h-4 w-4" />}
          tone="green"
        />
        <StatCard
          label="Outstanding Balance"
          value={formatNaira(outstanding)}
          hint={outstanding === 0 ? "All fees settled" : "Payment required"}
          icon={<IconShield className="h-4 w-4" />}
          tone={outstanding === 0 ? "green" : "red"}
        />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <Panel>
          <PanelHeader
            title="Fee Breakdown"
            description="Breakdown of charges for the current session"
            action={<Badge tone="navy">Session 2025/2026</Badge>}
          />
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#EEF2F8] text-left text-[0.68rem] font-bold uppercase tracking-[0.12em] text-[#94A3B8]">
                  <th className="px-5 py-3 md:px-6">Item</th>
                  <th className="px-5 py-3">Category</th>
                  <th className="px-5 py-3 text-right md:px-6">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF2F8]">
                {FEE_ITEMS.map((item) => (
                  <tr key={item.title} className="transition-colors hover:bg-[#111111]">
                    <td className="px-5 py-3.5 font-medium text-[#FAFAFA] md:px-6">{item.title}</td>
                    <td className="px-5 py-3.5 text-[#A3A3A3]">{item.category}</td>
                    <td className="px-5 py-3.5 text-right font-semibold text-[#FAFAFA] md:px-6">
                      {formatNaira(item.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t border-[#2A2A2A] bg-[#111111]">
                  <td colSpan={2} className="px-5 py-3.5 font-bold text-[#FAFAFA] md:px-6">
                    Total
                  </td>
                  <td className="px-5 py-3.5 text-right font-display text-base font-extrabold text-[#BFFF3C] md:px-6">
                    {formatNaira(total)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </Panel>

        <div className="space-y-6">
          <Panel className="overflow-hidden">
            <div className="bg-[linear-gradient(150deg,#171717,#050505)] p-6 text-white">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-[#BFFF3C]">
                Outstanding Balance
              </p>
              <p className="mt-2 font-display text-3xl font-extrabold">{formatNaira(outstanding)}</p>
              <p className="mt-1 text-sm text-[#C3D0E2]">
                {outstanding === 0 ? "You have no outstanding fees. Thank you!" : "Settle before 30th November, 2025."}
              </p>
            </div>
            <div className="p-6">
              <button
                onClick={() => setShowPay(true)}
                disabled={outstanding === 0}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[linear-gradient(135deg,#BFFF3C,#BFFF3C)] px-5 py-3 text-sm font-bold text-black transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
              >
                <IconWallet className="h-4 w-4" />
                {outstanding === 0 ? "Fully Paid" : "Pay Now"}
              </button>
              <p className="mt-3 text-center text-xs text-[#94A3B8]">
                Secure payment via card, bank transfer or POS.
              </p>
            </div>
          </Panel>

          <Panel className="bg-[linear-gradient(160deg,#111111,#F1F5FA)] p-5">
            <div className="flex items-center gap-2 text-[#8FE000]">
              <IconSparkle className="h-4 w-4" />
              <p className="text-xs font-bold uppercase tracking-wide">Payment Options</p>
            </div>
            <ul className="mt-3 space-y-2 text-xs text-[#A3A3A3]">
              <li>• Debit / Credit card (Verve, Mastercard, Visa)</li>
              <li>• Bank transfer to university account</li>
              <li>• POS at designated bank branches</li>
            </ul>
          </Panel>
        </div>
      </div>

      <Panel className="mt-6">
        <PanelHeader title="Payment History" description="Your recent fee payments" />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#EEF2F8] text-left text-[0.68rem] font-bold uppercase tracking-[0.12em] text-[#94A3B8]">
                <th className="px-5 py-3 md:px-6">Reference</th>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3">Method</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right md:px-6">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF2F8]">
              {payments.map((p) => (
                <tr key={p.id} className="transition-colors hover:bg-[#111111]">
                  <td className="px-5 py-3.5 font-mono text-xs font-semibold text-[#BFFF3C] md:px-6">{p.reference}</td>
                  <td className="px-5 py-3.5 text-[#A3A3A3]">{formatDate(p.date)}</td>
                  <td className="px-5 py-3.5 text-[#A3A3A3]">{p.method}</td>
                  <td className="px-5 py-3.5">
                    <Badge tone={p.status === "Successful" ? "green" : p.status === "Pending" ? "gold" : "red"}>
                      {p.status}
                    </Badge>
                  </td>
                  <td className="px-5 py-3.5 text-right font-semibold text-[#FAFAFA] md:px-6">
                    {formatNaira(p.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      {/* Payment modal */}
      {showPay && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[#050505]/60 backdrop-blur-sm" onClick={() => !processing && setShowPay(false)} />
          <div className="relative w-full max-w-md rounded-2xl bg-[#111111] p-6 shadow-lift">
            <button
              onClick={() => setShowPay(false)}
              disabled={processing}
              className="absolute right-4 top-4 rounded-lg p-1.5 text-[#94A3B8] hover:bg-[#111111]"
              aria-label="Close"
            >
              <IconClose className="h-5 w-5" />
            </button>
            <h3 className="font-display text-lg font-bold text-[#FAFAFA]">Pay Outstanding Fees</h3>
            <p className="mt-1 text-sm text-[#A3A3A3]">
              Amount to pay: <strong className="text-[#FAFAFA]">{formatNaira(outstanding)}</strong>
            </p>

            <div className="mt-5 space-y-2">
              {(["Card", "Bank Transfer", "POS"] as const).map((m) => (
                <label
                  key={m}
                  className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3 transition-colors ${
                    method === m ? "border-[#BFFF3C] bg-[#161616]" : "border-[#2A2A2A] hover:bg-[#111111]"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="pay-method"
                      checked={method === m}
                      onChange={() => setMethod(m)}
                      className="h-4 w-4 accent-[#BFFF3C]"
                    />
                    <span className="text-sm font-medium text-[#FAFAFA]">{m}</span>
                  </span>
                  {m === "Card" && <span className="text-xs font-semibold text-[#94A3B8]">Verve / Mastercard / Visa</span>}
                </label>
              ))}
            </div>

            <button
              onClick={handlePay}
              disabled={processing}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[linear-gradient(135deg,#D4FF4D,#A8E81A)] px-5 py-3 text-sm font-semibold text-black transition-transform hover:-translate-y-0.5 disabled:opacity-60"
            >
              {processing ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  Processing…
                </>
              ) : (
                `Pay ${formatNaira(outstanding)}`
              )}
            </button>
            <p className="mt-3 text-center text-xs text-[#94A3B8]">
              This is a demo — no real charge will be made.
            </p>
          </div>
        </div>
      )}

      {/* Receipt modal */}
      {receipt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[#050505]/60 backdrop-blur-sm" onClick={() => setReceipt(null)} />
          <div className="relative w-full max-w-sm rounded-2xl bg-[#111111] p-7 text-center shadow-lift">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <IconCheck className="h-7 w-7" />
            </span>
            <h3 className="mt-4 font-display text-lg font-bold text-[#FAFAFA]">Payment Successful</h3>
            <p className="mt-1 text-sm text-[#A3A3A3]">Your fee payment has been recorded.</p>
            <div className="mt-4 space-y-1.5 rounded-xl bg-[#111111] p-4 text-left text-xs">
              <div className="flex justify-between">
                <span className="text-[#94A3B8]">Amount</span>
                <span className="font-semibold text-[#FAFAFA]">{formatNaira(receipt.amount)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#94A3B8]">Method</span>
                <span className="font-semibold text-[#FAFAFA]">{receipt.method}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#94A3B8]">Reference</span>
                <span className="font-mono font-semibold text-[#BFFF3C]">{receipt.reference}</span>
              </div>
            </div>
            <button
              onClick={() => setReceipt(null)}
              className="mt-5 w-full rounded-xl bg-[#BFFF3C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#171717]"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}