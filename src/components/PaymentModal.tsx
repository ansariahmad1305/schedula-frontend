"use client";
import { useState, useEffect } from "react";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  amount: string;
}

export default function PaymentModal({ isOpen, onClose, onSuccess, amount }: PaymentModalProps) {
  const [method, setMethod] = useState<"upi" | "card">("upi");
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes timer
  const [status, setStatus] = useState<"idle" | "processing" | "success" | "failed">("idle");

  useEffect(() => {
    if (!isOpen) {
      setTimeLeft(300);
      setStatus("idle");
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setStatus("failed");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isOpen]);

  if (!isOpen) return null;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const handlePay = () => {
    setStatus("processing");
    setTimeout(() => {
      setStatus("success");
      setTimeout(() => {
        onSuccess();
        onClose();
      }, 1200);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-[var(--line)]">
        <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
          <h3 className="text-lg font-semibold text-[var(--ink)]">Complete Payment</h3>
          <button onClick={onClose} className="text-stone-400 hover:text-stone-600 font-bold" type="button">✕</button>
        </div>

        {status === "success" ? (
          <div className="py-8 text-center space-y-3">
            <div className="mx-auto grid size-12 place-items-center rounded-full bg-emerald-100 text-emerald-600 font-bold text-xl">✓</div>
            <p className="text-lg font-semibold text-emerald-800">Payment Successful!</p>
            <p className="text-sm text-[var(--muted)]">Your appointment has been securely confirmed.</p>
          </div>
        ) : status === "failed" ? (
          <div className="py-8 text-center space-y-3">
            <div className="mx-auto grid size-12 place-items-center rounded-full bg-red-100 text-red-600 font-bold text-xl">✕</div>
            <p className="text-lg font-semibold text-red-800">Payment Time Expired</p>
            <p className="text-sm text-[var(--muted)]">Please try booking again.</p>
            <button onClick={onClose} className="mt-2 rounded-lg bg-stone-800 px-4 py-2 text-sm text-white font-semibold">Close</button>
          </div>
        ) : (
          <div className="mt-4 space-y-5">
            <div className="flex items-center justify-between rounded-xl bg-stone-50 p-3.5 border border-[var(--line)]">
              <div>
                <p className="text-xs text-[var(--muted)]">Amount to pay</p>
                <p className="text-xl font-bold text-[var(--ink)]">{amount}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-[var(--muted)]">Time remaining</p>
                <p className="text-sm font-semibold text-amber-600">{formatTime(timeLeft)}</p>
              </div>
            </div>

            <div className="flex gap-2 p-1 bg-stone-100 rounded-lg">
              <button onClick={() => setMethod("upi")} className={`flex-1 rounded-md py-2 text-sm font-medium ${method === "upi" ? "bg-white shadow-sm text-[var(--brand)]" : "text-[var(--muted)]"}`} type="button">UPI / QR</button>
              <button onClick={() => setMethod("card")} className={`flex-1 rounded-md py-2 text-sm font-medium ${method === "card" ? "bg-white shadow-sm text-[var(--brand)]" : "text-[var(--muted)]"}`} type="button">Credit / Debit Card</button>
            </div>

            {method === "upi" ? (
              <div className="space-y-3 text-center py-2">
                <div className="mx-auto size-32 rounded-lg border-2 border-dashed border-stone-300 grid place-items-center text-xs text-[var(--muted)] bg-stone-50">QR Code Placeholder</div>
                <input type="text" placeholder="Enter UPI ID (e.g. username@upi)" className="w-full rounded-lg border border-[var(--line)] px-3 py-2 text-sm focus:outline-none focus:border-[var(--brand)]" />
              </div>
            ) : (
              <div className="space-y-3 py-2">
                <input type="text" placeholder="Card Number" className="w-full rounded-lg border border-[var(--line)] px-3 py-2 text-sm focus:outline-none focus:border-[var(--brand)]" />
                <div className="grid grid-cols-2 gap-2">
                  <input type="text" placeholder="MM / YY" className="rounded-lg border border-[var(--line)] px-3 py-2 text-sm focus:outline-none focus:border-[var(--brand)]" />
                  <input type="password" placeholder="CVV" className="rounded-lg border border-[var(--line)] px-3 py-2 text-sm focus:outline-none focus:border-[var(--brand)]" />
                </div>
              </div>
            )}

            <button onClick={handlePay} disabled={status === "processing"} className="w-full rounded-xl bg-[var(--brand)] py-3 text-sm font-semibold text-white hover:bg-[var(--brand-deep)] disabled:opacity-50" type="button">
              {status === "processing" ? "Processing payment..." : `Pay ${amount}`}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}