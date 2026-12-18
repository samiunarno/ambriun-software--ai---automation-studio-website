'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  Bot,
  Check,
  CheckCircle2,
  Clock,
  FileText,
  Mail,
  MapPin,
  Package,
  Plus,
  Send,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Truck,
  Users,
} from 'lucide-react';

const BRANCH_STOCK_DATA = {
  Dhaka: { skus: '1,248 SKUs', value: '৳42.8L', status: 'Synced · 14s ago' },
  Chattogram: { skus: '842 SKUs', value: '৳24.6L', status: 'Synced · 28s ago' },
  Sylhet: { skus: '519 SKUs', value: '৳16.8L', status: 'Synced · 41s ago' },
} as const;

export function HeroProductCollage() {
  const [branch, setBranch] = useState<keyof typeof BRANCH_STOCK_DATA>('Dhaka');
  const [leaveRequested, setLeaveRequested] = useState(false);

  const activeBranch = BRANCH_STOCK_DATA[branch];

  return (
    <div className="relative mx-auto w-full max-w-[560px] select-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2 sm:-inset-6 rounded-[36px] bg-gradient-to-tr from-[#FC5200]/15 via-[#FD7705]/10 to-transparent blur-2xl"
      />

      <div className="relative rounded-2xl border border-black/10 bg-white p-5 sm:p-6 shadow-[0_24px_60px_rgba(15,23,42,0.08)]">
        <div className="flex items-center justify-between gap-3 border-b border-black/5 pb-3.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]/80" />
            <span className="ml-2 text-xs font-medium text-[#0F172A]">Sales overview</span>
          </div>
          <span className="text-[11px] font-mono text-[#64748B]">This month</span>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3">
          <div className="rounded-xl border border-black/5 bg-[#FFF8F3] p-3">
            <p className="text-[11px] font-medium text-[#64748B]">Revenue</p>
            <p className="mt-1 font-display text-lg sm:text-xl font-bold text-[#0F172A] tabular-nums">
              ৳12.4L
            </p>
            <p className="mt-0.5 font-mono text-[11px] font-semibold text-[#059669]">+18.2%</p>
          </div>
          <div className="rounded-xl border border-black/5 bg-[#F8FAFC] p-3">
            <p className="text-[11px] font-medium text-[#64748B]">Orders</p>
            <p className="mt-1 font-display text-lg sm:text-xl font-bold text-[#0F172A] tabular-nums">
              1,284
            </p>
            <p className="mt-0.5 font-mono text-[11px] font-semibold text-[#059669]">+9.4%</p>
          </div>
          <div className="rounded-xl border border-black/5 bg-[#0F172A] p-3 text-white">
            <p className="text-[11px] font-medium text-white/70">AI replies</p>
            <p className="mt-1 font-display text-lg sm:text-xl font-bold tabular-nums">3,912</p>
            <p className="mt-0.5 font-mono text-[11px] font-semibold text-[#FD7705]">24/7</p>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-black/10 bg-white p-3.5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#0F172A]">ERP · Stock</span>
              <span className="font-mono text-[10px] text-[#059669]">{activeBranch.status}</span>
            </div>
            <div className="mt-2.5 flex items-center gap-1 rounded-lg bg-[#F1F5F9] p-1">
              {(Object.keys(BRANCH_STOCK_DATA) as Array<keyof typeof BRANCH_STOCK_DATA>).map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBranch(b)}
                  className={`flex-1 rounded-md px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                    branch === b
                      ? 'bg-white text-[#0F172A] shadow-xs'
                      : 'text-[#64748B] hover:text-[#0F172A]'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <span className="font-mono text-xs text-[#475569]">{activeBranch.skus}</span>
              <span className="font-display text-sm font-bold text-[#0F172A] tabular-nums">
                {activeBranch.value}
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-black/10 bg-[#FFFDFB] p-3.5 shadow-sm flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-medium text-[#64748B]">Good morning, Attendance</p>
              <div className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#0F172A]">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#059669] shrink-0" />
                <span>Checked in 09:02</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setLeaveRequested((prev) => !prev)}
              className={`mt-3 w-full rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                leaveRequested
                  ? 'border-[#059669]/30 bg-[#ECFDF5] text-[#047857]'
                  : 'border-black/10 bg-white text-[#0F172A] hover:border-[#FC5200]'
              }`}
            >
              {leaveRequested ? 'Leave request queued' : 'Apply leave'}
            </button>
          </div>
        </div>

        <div className="mt-4 rounded-xl bg-[#0A0A0A] p-3.5 text-white flex items-start gap-3">
          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#FC5200] text-white">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-mono font-semibold text-[#FD7705]">Backbenchers Lab AI</p>
            <p className="mt-0.5 text-xs text-white/90 leading-snug">
              New lead from WhatsApp, 3 laptops, Dhaka delivery. Added to CRM.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BentoErpFlow() {
  const steps = [
    { title: 'Sale at Branch 04 POS', tag: 'POS' },
    { title: 'Stock updated in warehouse', tag: 'SYNC' },
    { title: 'Ledger & VAT posted', tag: 'ACCOUNTS' },
    { title: 'Head office dashboard live', tag: 'LIVE' },
  ];
  return (
    <div className="mt-5 rounded-xl border border-black/10 bg-[#FFFDFB] p-4 space-y-2.5">
      {steps.map((s, idx) => (
        <div
          key={s.title}
          className="flex items-center justify-between gap-2 rounded-lg border border-black/5 bg-white px-3 py-2 text-xs shadow-2xs"
        >
          <span className="flex items-center gap-2 font-medium text-[#0F172A]">
            <span className="font-mono text-[10px] font-bold text-[#FC5200]">0{idx + 1}</span>
            {s.title}
          </span>
          <span className="font-mono text-[10px] font-semibold text-[#059669]">{s.tag}</span>
        </div>
      ))}
    </div>
  );
}

export function BentoChatbotPreview() {
  return (
    <div className="mt-5 rounded-xl border border-black/10 bg-[#0F172A] p-4 text-xs space-y-2.5 text-white">
      <div className="flex justify-end">
        <div className="rounded-xl rounded-tr-xs bg-white/10 px-3 py-2 text-white/90 max-w-[85%]">
          Price of the blue kurti?
        </div>
      </div>
      <div className="flex justify-start">
        <div className="rounded-xl rounded-tl-xs bg-[#FC5200] px-3 py-2 text-white max-w-[90%]">
          ৳1,250, sizes M, L, XL in stock. Should I reserve one for you?
        </div>
      </div>
      <div className="flex justify-end">
        <div className="rounded-xl rounded-tr-xs bg-white/10 px-3 py-2 text-white font-bengali">
          হ্যাঁ, L সাইজ
        </div>
      </div>
    </div>
  );
}

const SHOPBOT_PRESETS: Record<string, string> = {
  'Hi! Do you have the black hoodie in size L?':
    'Ji ache! Premium Fleece Black Hoodie, size L, ৳1,490. 6 pcs stock e ache. Dhanmondi te 24h delivery.',
  'Apnader kache blue kurta M size ache?':
    'Ji ache! Blue cotton kurta, size M, ৳1,450. 3 ta stock e ache. Order korte chan?',
};

export function AiShopBotWidget({
  storeName = 'ShopBot · Kaporer Bari',
  compact = false,
}: {
  storeName?: string;
  compact?: boolean;
}) {
  const [messages, setMessages] = useState<{ from: 'user' | 'bot'; text: string }[]>([
    { from: 'user', text: 'Hi! Do you have the black hoodie in size L?' },
    {
      from: 'bot',
      text: 'Ji ache! Premium Fleece Black Hoodie (Size L) — ৳1,490, 6 pcs in stock. Should I book Cash on Delivery?',
    },
  ]);
  const [input, setInput] = useState('');

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const presetReply =
      SHOPBOT_PRESETS[trimmed] ??
      (trimmed.toLowerCase().includes('kurta') || trimmed.toLowerCase().includes('blue')
        ? 'Ji ache! Blue cotton kurta size M — ৳1,450. Dhanmondi te 1 din e delivery, charge ৳60.'
        : 'Got it! Checking live warehouse stock now — available for immediate dispatch across Dhaka (৳60 delivery). Would you like to confirm?');

    setMessages((prev) => [
      ...prev.slice(-3),
      { from: 'user', text: trimmed },
      { from: 'bot', text: presetReply },
    ]);
    setInput('');
  };

  return (
    <div className="rounded-2xl border border-white/15 bg-[#161616] p-4 sm:p-5 text-white shadow-2xl">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FC5200] text-white">
            <Bot className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-semibold text-white">{storeName}</p>
            <p className="text-[11px] text-[#34D399]">Online · replies instantly</p>
          </div>
        </div>
        <span className="rounded-md bg-[#25D366]/15 px-2.5 py-1 text-[11px] font-medium text-[#4ADE80]">
          WhatsApp
        </span>
      </div>

      <div className={`mt-4 space-y-2.5 ${compact ? 'min-h-[160px]' : 'min-h-[195px]'}`}>
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed ${
                msg.from === 'user'
                  ? 'bg-white/10 text-white rounded-tr-xs'
                  : 'bg-[#262626] border border-white/10 text-white/95 rounded-tl-xs'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {Object.keys(SHOPBOT_PRESETS).map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => sendMessage(preset)}
            className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-white/80 hover:border-[#FD7705]/60 hover:text-white transition-colors cursor-pointer text-left"
          >
            {preset}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="mt-3 flex items-center gap-2 rounded-xl border border-white/15 bg-[#0A0A0A] px-3 py-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type in Bangla or English…"
          aria-label="Test AI ShopBot chat"
          className="w-full bg-transparent text-xs text-white placeholder:text-white/40 focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Send test message"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#FC5200] text-white hover:brightness-110 cursor-pointer"
        >
          <Send className="h-3.5 w-3.5" />
        </button>
      </form>

      <div className="mt-3 flex items-center justify-between text-[11px] text-[#A3A3A3]">
        <span>3 sec average reply time</span>
        <span className="font-mono font-semibold text-[#FD7705]">+142 leads this week</span>
      </div>
    </div>
  );
}

const INVENTORY_ROWS = [
  { product: 'Cotton Panjabi, M', branch: 'Dhaka', qty: 412, status: 'OK' },
  { product: 'Rice 25kg bag', branch: 'Ctg', qty: 18, status: 'Low' },
  { product: 'LED Bulb 12W', branch: 'Sylhet', qty: 960, status: 'OK' },
];

export function ErpInventoryMockup() {
  const [selectedBranch, setSelectedBranch] = useState<'All' | 'Dhaka' | 'Ctg' | 'Sylhet'>('All');
  const [poCreated, setPoCreated] = useState(false);

  const visibleRows =
    selectedBranch === 'All'
      ? INVENTORY_ROWS
      : INVENTORY_ROWS.filter((r) => r.branch === selectedBranch);

  return (
    <div className="rounded-2xl border border-black/10 bg-white shadow-[0_18px_50px_rgba(15,23,42,0.06)] overflow-hidden min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/5 bg-[#FAFAFA] px-4 py-3">
        <span className="font-mono text-[11px] text-[#475569]">erp.yourcompany.com / inventory</span>
        <span className="font-mono text-[11px] text-[#059669]">Synced across 12 branches</span>
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {(['All', 'Dhaka', 'Ctg', 'Sylhet'] as const).map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setSelectedBranch(b)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  selectedBranch === b
                    ? 'bg-[#0F172A] text-white'
                    : 'bg-[#F1F5F9] text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {b === 'All' ? 'All branches' : b}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setPoCreated((p) => !p)}
            className="inline-flex items-center gap-1 rounded-lg bg-[#FC5200] px-2.5 py-1 text-xs font-semibold text-white cursor-pointer hover:brightness-105"
          >
            <Plus className="h-3.5 w-3.5" />
            {poCreated ? 'PO Drafted' : 'New PO'}
          </button>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2.5">
          <div className="rounded-xl bg-[#FFF8F3] border border-black/5 p-3">
            <p className="text-[11px] text-[#64748B]">Stock value</p>
            <p className="mt-0.5 font-display text-base sm:text-lg font-bold text-[#0F172A] tabular-nums">
              ৳84.2L
            </p>
          </div>
          <div className="rounded-xl bg-[#FEF2F2] border border-[#FECACA]/60 p-3">
            <p className="text-[11px] text-[#991B1B]">Low stock</p>
            <p className="mt-0.5 font-display text-base sm:text-lg font-bold text-[#DC2626] tabular-nums">
              23 SKUs
            </p>
          </div>
          <div className="rounded-xl bg-[#F8FAFC] border border-black/5 p-3">
            <p className="text-[11px] text-[#64748B]">Branches</p>
            <p className="mt-0.5 font-display text-base sm:text-lg font-bold text-[#0F172A] tabular-nums">
              12
            </p>
          </div>
        </div>

        <div className="mt-4 overflow-hidden rounded-xl border border-black/10">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8FAFC] text-[#64748B]">
              <tr>
                <th className="px-3 py-2 font-medium">Product</th>
                <th className="px-3 py-2 font-medium">Branch</th>
                <th className="px-3 py-2 font-medium text-right">Qty</th>
                <th className="px-3 py-2 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5 text-[#0F172A]">
              {visibleRows.map((row) => (
                <tr key={row.product} className="hover:bg-[#FFFDFB]">
                  <td className="px-3 py-2.5 font-medium">{row.product}</td>
                  <td className="px-3 py-2.5 text-[#475569]">{row.branch}</td>
                  <td className="px-3 py-2.5 text-right font-mono tabular-nums">{row.qty}</td>
                  <td className="px-3 py-2.5 text-right">
                    <span
                      className={`font-mono font-semibold ${
                        row.status === 'Low' ? 'text-[#DC2626]' : 'text-[#059669]'
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function HrmPayrollMockup() {
  const [payrollRan, setPayrollRan] = useState(false);
  const [approvedLeave, setApprovedLeave] = useState(false);
  const [reviewedOt, setReviewedOt] = useState(false);

  return (
    <div className="rounded-2xl border border-black/10 bg-white shadow-[0_18px_50px_rgba(15,23,42,0.06)] overflow-hidden min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/5 bg-[#FAFAFA] px-4 py-3">
        <span className="font-mono text-[11px] text-[#475569]">hrm.yourcompany.com / payroll</span>
        <span className="font-mono text-[11px] text-[#059669]">Checked in 09:02 · GPS verified</span>
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs text-[#64748B]">Good morning, HR team</p>
            <p className="font-display text-sm font-bold text-[#0F172A]">October payroll</p>
          </div>
          <button
            type="button"
            onClick={() => setPayrollRan((p) => !p)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              payrollRan
                ? 'bg-[#059669] text-white'
                : 'bg-[#0F172A] text-white hover:bg-[#FC5200]'
            }`}
          >
            {payrollRan ? 'Payroll Processed' : 'Run payroll'}
          </button>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2.5">
          <div className="rounded-xl bg-[#F8FAFC] border border-black/5 p-3">
            <p className="text-[11px] text-[#64748B]">Present today</p>
            <p className="mt-0.5 font-display text-base sm:text-lg font-bold text-[#0F172A] tabular-nums">
              482 <span className="text-xs font-normal text-[#64748B]">/510</span>
            </p>
          </div>
          <div className="rounded-xl bg-[#FFF8F3] border border-black/5 p-3">
            <p className="text-[11px] text-[#64748B]">On leave</p>
            <p className="mt-0.5 font-display text-base sm:text-lg font-bold text-[#FC5200] tabular-nums">
              17
            </p>
          </div>
          <div className="rounded-xl bg-[#ECFDF5] border border-[#A7F3D0]/60 p-3">
            <p className="text-[11px] text-[#065F46]">Net payable</p>
            <p className="mt-0.5 font-display text-base sm:text-lg font-bold text-[#047857] tabular-nums">
              ৳96.8L
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-black/5 bg-[#FAFAFA] px-3.5 py-2.5 flex items-center justify-between text-xs">
          <span className="text-[#475569]">Attendance · last 14 days</span>
          <span className="font-mono font-bold text-[#0F172A]">94.6%</span>
        </div>

        <div className="mt-3 space-y-2">
          <div className="flex items-center justify-between gap-2 rounded-xl border border-black/10 bg-white px-3.5 py-2.5 text-xs">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#FFF0E5] font-mono text-[11px] font-bold text-[#FC5200]">
                FR
              </span>
              <span className="truncate font-medium text-[#0F172A]">
                Farhana R. · Leave request · 2 days
              </span>
            </div>
            <button
              type="button"
              onClick={() => setApprovedLeave((p) => !p)}
              className={`shrink-0 rounded-md px-2.5 py-1 font-semibold transition-colors cursor-pointer ${
                approvedLeave
                  ? 'bg-[#ECFDF5] text-[#047857]'
                  : 'bg-[#0F172A] text-white hover:bg-[#FC5200]'
              }`}
            >
              {approvedLeave ? 'Approved' : 'Approve'}
            </button>
          </div>

          <div className="flex items-center justify-between gap-2 rounded-xl border border-black/10 bg-white px-3.5 py-2.5 text-xs">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F1F5F9] font-mono text-[11px] font-bold text-[#475569]">
                MK
              </span>
              <span className="truncate font-medium text-[#0F172A]">
                Mahmud K. · Overtime · 6h
              </span>
            </div>
            <button
              type="button"
              onClick={() => setReviewedOt((p) => !p)}
              className={`shrink-0 rounded-md border px-2.5 py-1 font-semibold transition-colors cursor-pointer ${
                reviewedOt
                  ? 'border-[#059669]/30 bg-[#ECFDF5] text-[#047857]'
                  : 'border-black/15 bg-white text-[#0F172A] hover:border-[#FC5200]'
              }`}
            >
              {reviewedOt ? 'Verified' : 'Review'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function WebAppMockup() {
  return (
    <div className="rounded-2xl border border-black/10 bg-white shadow-[0_18px_50px_rgba(15,23,42,0.06)] overflow-hidden">
      <div className="flex items-center justify-between gap-2 border-b border-black/5 bg-[#FAFAFA] px-4 py-3">
        <span className="font-mono text-[11px] text-[#475569]">app.yourcompany.com / overview</span>
        <span className="font-mono text-[11px] font-semibold text-[#059669]">99.9% uptime</span>
      </div>
      <div className="p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between">
          <p className="font-display text-sm font-bold text-[#0F172A]">Overview</p>
          <span className="rounded-lg bg-[#0F172A] px-2.5 py-1 text-xs font-medium text-white">
            + New customer
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          <div className="rounded-xl bg-[#FFF8F3] p-3">
            <p className="text-[11px] text-[#64748B]">MRR</p>
            <p className="mt-0.5 font-display text-lg font-bold text-[#0F172A] tabular-nums">$18.4k</p>
          </div>
          <div className="rounded-xl bg-[#F8FAFC] p-3">
            <p className="text-[11px] text-[#64748B]">Active users</p>
            <p className="mt-0.5 font-display text-lg font-bold text-[#0F172A] tabular-nums">2,341</p>
          </div>
          <div className="rounded-xl bg-[#F8FAFC] p-3">
            <p className="text-[11px] text-[#64748B]">Tickets</p>
            <p className="mt-0.5 font-display text-lg font-bold text-[#FC5200] tabular-nums">14</p>
          </div>
        </div>

        <div className="rounded-xl border border-black/10 p-3.5">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="text-[#475569]">Signups · last 8 weeks</span>
            <span className="font-mono font-semibold text-[#059669]">+18%</span>
          </div>
          <div className="flex items-end gap-1.5 h-12">
            {[42, 48, 45, 58, 63, 72, 81, 95].map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%` }}
                className={`flex-1 rounded-t-sm ${i === 7 ? 'bg-[#FC5200]' : 'bg-[#0F172A]/15'}`}
              />
            ))}
          </div>
        </div>

        <div className="divide-y divide-black/5 rounded-xl border border-black/10 text-xs">
          <div className="flex items-center justify-between px-3.5 py-2.5">
            <span className="font-medium text-[#0F172A]">Meghna Traders</span>
            <span className="text-[#64748B]">Pro · <strong className="text-[#059669]">Active</strong></span>
          </div>
          <div className="flex items-center justify-between px-3.5 py-2.5">
            <span className="font-medium text-[#0F172A]">Delta Pharma</span>
            <span className="text-[#64748B]">Team · <strong className="text-[#D97706]">Trial</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MobileAppMockup() {
  return (
    <div className="mx-auto w-full max-w-[340px] rounded-[28px] border-[6px] border-[#0F172A] bg-white p-4 shadow-[0_22px_55px_rgba(15,23,42,0.14)]">
      <div className="flex items-center justify-between text-[11px] text-[#64748B] pb-3 border-b border-black/5">
        <span className="flex items-center gap-1 font-medium text-[#0F172A]">
          <MapPin className="h-3.5 w-3.5 text-[#FC5200]" />
          Deliver to Banani, Dhaka
        </span>
        <span className="flex items-center gap-0.5 font-mono font-semibold text-[#0F172A]">
          <Star className="h-3 w-3 fill-[#F59E0B] text-[#F59E0B]" />
          4.8
        </span>
      </div>

      <div className="mt-3 rounded-xl bg-[#F8FAFC] border border-black/5 px-3 py-2 text-xs text-[#94A3B8]">
        Search food, groceries…
      </div>

      <div className="mt-3 rounded-xl bg-[#0F172A] p-3.5 text-white">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold">Order #4821</span>
          <span className="font-mono text-[#FD7705]">On the way</span>
        </div>
        <div className="mt-2 flex items-center gap-2 text-xs text-white/80">
          <Truck className="h-4 w-4 text-[#34D399]" />
          <span>Rider · 8 min away</span>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-xl border border-black/10 p-2.5">
          <p className="text-[11px] text-[#64748B]">Payment</p>
          <p className="mt-0.5 font-semibold text-[#0F172A]">bKash / Nagad</p>
        </div>
        <div className="rounded-xl border border-black/10 p-2.5">
          <p className="text-[11px] text-[#64748B]">Stores</p>
          <p className="mt-0.5 font-semibold text-[#0F172A]">Play & App Store</p>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between rounded-xl bg-gradient-to-r from-[#FD7705] to-[#FC5200] px-4 py-2.5 text-xs font-semibold text-white">
        <span>Checkout · ৳1,240</span>
        <ArrowRight className="h-4 w-4" />
      </div>
    </div>
  );
}

export function AiAgentMockup() {
  const steps = [
    { icon: Mail, label: 'New order email from Delta Pharma', tag: 'trigger' },
    { icon: FileText, label: 'Read PDF · extract 12 line items', tag: 'OCR' },
    { icon: Package, label: 'Check stock & create order in ERP', tag: 'ERP API' },
    { icon: Check, label: 'Generate invoice & reply to customer', tag: 'Done' },
    { icon: Users, label: 'Notify sales team on Slack', tag: 'Alert' },
  ];

  return (
    <div className="rounded-2xl border border-black/10 bg-[#0A0A0A] p-5 text-white shadow-[0_22px_55px_rgba(15,23,42,0.16)]">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div>
          <p className="text-sm font-semibold text-white">Order Agent</p>
          <p className="text-[11px] font-mono text-[#34D399]">Running · 214 tasks today</p>
        </div>
        <span className="rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-mono text-[#FD7705]">
          Auto
        </span>
      </div>

      <div className="mt-4 space-y-2.5">
        {steps.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.label}
              className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#161616] px-3.5 py-2.5 text-xs"
            >
              <span className="flex items-center gap-2.5 text-white/90">
                <Icon className="h-3.5 w-3.5 text-[#FD7705] shrink-0" />
                {s.label}
              </span>
              <span className="font-mono text-[10px] text-[#A3A3A3] shrink-0">{s.tag}</span>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-between rounded-xl bg-white/5 px-3.5 py-2.5 text-xs">
        <span className="text-[#A3A3A3]">Manual processing vs Agent</span>
        <span className="font-mono font-bold text-[#FD7705]">4 min → 20 sec per order</span>
      </div>
    </div>
  );
}

export function WebsiteShowcaseMockup() {
  return (
    <div className="rounded-2xl border border-black/10 bg-white shadow-[0_18px_50px_rgba(15,23,42,0.06)] overflow-hidden">
      <div className="flex items-center justify-between border-b border-black/5 bg-[#FAFAFA] px-4 py-3">
        <span className="font-mono text-[11px] text-[#475569]">yourbrand.com</span>
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#059669]">
          <ShieldCheck className="h-3.5 w-3.5" />
          SSL & SEO Ready
        </span>
      </div>

      <div className="p-5 space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-black/10 bg-[#FFF8F3] p-4">
            <p className="text-xs font-medium text-[#475569]">CMS website</p>
            <p className="mt-1 font-display text-2xl font-bold text-[#0F172A] tabular-nums">$300</p>
            <p className="mt-1 text-[11px] text-[#64748B]">WordPress, Shopify, Webflow</p>
          </div>
          <div className="rounded-xl border border-[#FC5200]/30 bg-[#0F172A] p-4 text-white">
            <p className="text-xs font-medium text-white/75">Custom coded</p>
            <p className="mt-1 font-display text-2xl font-bold text-[#FD7705] tabular-nums">$800</p>
            <p className="mt-1 text-[11px] text-white/65">Built from scratch</p>
          </div>
        </div>

        <div className="rounded-xl border border-black/10 p-3.5 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 font-medium text-[#0F172A]">
              <Smartphone className="h-3.5 w-3.5 text-[#FC5200]" />
              Core Web Vitals & Mobile Speed
            </span>
            <span className="font-mono font-bold text-[#059669]">99 / 100</span>
          </div>
          <div className="h-2 w-full rounded-full bg-[#F1F5F9] overflow-hidden">
            <div className="h-full w-[99%] rounded-full bg-gradient-to-r from-[#FD7705] to-[#FC5200]" />
          </div>
          <div className="flex items-center justify-between text-[11px] text-[#64748B]">
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" /> 2–4 weeks CMS
            </span>
            <span>4–8 weeks Custom</span>
          </div>
        </div>
      </div>
    </div>
  );
}
