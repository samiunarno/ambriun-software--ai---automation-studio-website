'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, SplitText } from '@/motion/gsapSetup';
import { MOTION_CONFIG as M } from '@/motion/config';
import { useScrollDeferred } from '@/motion/preferences';
import { BRANCH_STOCK_DATA, SHOPBOT_PRESETS, INVENTORY_ROWS, ERP_FLOW, AGENT_STEPS, demo } from '@/content/demos';
import '@/layouts/demos.css';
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


function Sample() {
  return <div className="sample-label font-mono">{demo.sample}</div>;
}

// Keep the original formatted content intact outside the visible animation.
function useDemoMotion() {
  const scope = useRef<HTMLDivElement>(null);
  const paused = useScrollDeferred(scope);
  useGSAP(() => {
    const el = scope.current;
    if (!el || paused) return;
    const reveal = gsap.timeline({
      scrollTrigger:{trigger:el, start:M.scroll.start, once:true},
      defaults:{duration:M.duration.reveal, ease:M.ease.gsap},
    });
    const restore: (() => void)[] = [];
    el.querySelectorAll('p.tabular-nums').forEach(field => {
      const node = field.firstChild;
      const original = node?.textContent;
      const number = original?.match(/[0-9,]+(?:\.[0-9]+)?/)?.[0];
      if (!node || !original || !number) return;
      const counter = { n:0 };
      const decimals = number.split('.')[1]?.length ?? 0;
      const value = Number(number.replace(/,/g, ''));
      const format = new Intl.NumberFormat('en-US', {minimumFractionDigits:decimals, maximumFractionDigits:decimals});
      const reset = () => { node.textContent = original; };
      restore.push(reset);
      reveal.to(counter, {
        n:value,
        onUpdate:() => { node.textContent = original.replace(number, format.format(counter.n)); },
        onComplete:reset,
      },0);
    });
    const rows = el.querySelectorAll('[data-demo-row]');
    if (rows.length) reveal.from(rows, { y:M.distance.magneticPx, opacity:0, stagger:M.stagger.relaxed, clearProps:'opacity,transform' },0);
    const line = el.querySelector('[data-draw]');
    if (line) reveal.from(line, {scaleX:0, transformOrigin:'left'},0);
    return () => restore.forEach(fn => fn());
  }, {scope, dependencies:[paused], revertOnUpdate:true});
  return scope;
}

function Message({ text, incoming }: { text:string; incoming:boolean }) {
  const line = useRef<HTMLSpanElement>(null);
  const paused = useScrollDeferred(line);
  useGSAP(() => {
    const target = line.current;
    if (!target || paused) return;
    const bengali = /[\u0980-\u09e3\u09e6-\u09ff]/.test(text);
    const words = incoming && !bengali ? SplitText.create(target, { type:'words', aria:'auto' }) : null;
    gsap.from(words?.words ?? target, {
      opacity:0, duration:words ? M.duration.micro : M.duration.reveal,
      stagger:words ? M.stagger.tight : 0,
      delay:incoming ? M.duration.micro : 0,
      ease:M.ease.gsap, scrollTrigger:{trigger:target, once:true, start:M.scroll.start},
    });
    return () => words?.revert();
  }, {scope:line, dependencies:[text, paused, incoming], revertOnUpdate:true});
  return <span ref={line}>{text}</span>;
}

function SalesCurve() {
  const group = useRef<SVGSVGElement>(null);
  const paused = useScrollDeferred(group);
  useGSAP(() => {
    if (!group.current || paused) return;
    gsap.fromTo(group.current.querySelector('[data-series]'), {drawSVG:'0%'}, {
      drawSVG:'100%', duration:M.duration.section, ease:M.ease.gsap,
      scrollTrigger:{trigger:group.current, once:true, start:M.scroll.start},
    });
  }, {scope:group, dependencies:[paused], revertOnUpdate:true});
  return (
    <svg ref={group} viewBox="0 0 504 74" className="mt-4 w-full" fill="none" aria-hidden>
      {[14,37,60].map(y => <path key={y} d={'M0 ' + y + 'H504'} stroke="#99baff" strokeOpacity=".17" strokeDasharray="2 4" />)}
      <path data-series d={demo.salesCurve} stroke="#6c9bff" strokeWidth="2" />
      <circle cx="498" cy="10" r="4" fill="#a5e8ff" stroke="#2153c9" />
    </svg>
  );
}

export function HeroProductCollage() {
  const [branch, setBranch] = useState<keyof typeof BRANCH_STOCK_DATA>('Dhaka');
  const [leaveRequested, setLeaveRequested] = useState(false);

  const activeBranch = BRANCH_STOCK_DATA[branch];

  return (
    <div className="demo-widget relative mx-auto w-full max-w-[560px] select-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2 sm:-inset-6 rounded-[36px] bg-gradient-to-tr from-[#215cf0]/15 via-[#62adff]/10 to-transparent blur-2xl"
      />

      <div className="relative rounded-2xl border border-white/10 bg-[#0a142c] p-5 sm:p-6 shadow-2xl">
        <Sample />
        <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]/80" />
            <span className="ml-2 text-xs font-medium text-[#f0f5ff]">Sales overview</span>
          </div>
          <span className="text-[11px] font-mono text-[#a4b6d9]">This month</span>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3">
          <div className="rounded-xl border border-white/10 bg-[#142856] p-3">
            <p className="text-[11px] font-medium text-[#a4b6d9]">Revenue</p>
            <p className="mt-1 font-display text-lg sm:text-xl font-semibold text-[#f0f5ff] tabular-nums">
              ৳12.4L
            </p>
            <p className="mt-0.5 font-mono text-[11px] font-semibold text-[#69efbe]">+18.2%</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#101d39] p-3">
            <p className="text-[11px] font-medium text-[#a4b6d9]">Orders</p>
            <p className="mt-1 font-display text-lg sm:text-xl font-semibold text-[#f0f5ff] tabular-nums">
              1,284
            </p>
            <p className="mt-0.5 font-mono text-[11px] font-semibold text-[#69efbe]">+9.4%</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#142b57] p-3 text-white">
            <p className="text-[11px] font-medium text-white/70">AI replies</p>
            <p className="mt-1 font-display text-lg sm:text-xl font-semibold tabular-nums">3,912</p>
            <p className="mt-0.5 font-mono text-[11px] font-semibold text-[#96baff]">24/7</p>
          </div>
        </div>

        <SalesCurve />

        <div className="mt-4 grid gap-3 demo-pair">
          <div className="rounded-xl border border-white/10 bg-[#0a142c] p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#f0f5ff]">ERP · Stock</span>
              <span className="font-mono text-[11px] text-[#69efbe]">{activeBranch.status}</span>
            </div>
            <div className="mt-2.5 flex flex-wrap items-center gap-1 rounded-lg bg-[#17274a] p-1">
              {(Object.keys(BRANCH_STOCK_DATA) as Array<keyof typeof BRANCH_STOCK_DATA>).map((b) => (
                <button
                  key={b} aria-pressed={branch === b}
                  type="button"
                  onClick={() => setBranch(b)}
                  className={`flex-auto whitespace-nowrap rounded-md px-1 py-1 text-[11px] font-medium cursor-pointer ${
                    branch === b
                      ? 'bg-[#0a142c] text-[#f0f5ff]'
                      : 'text-[#a4b6d9] hover:text-[#f0f5ff]'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <span className="font-mono text-xs text-[#bbcaeb]">{activeBranch.skus}</span>
              <span className="font-display text-sm font-semibold text-[#f0f5ff] tabular-nums">
                {activeBranch.value}
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#0c1730] p-3.5  flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-medium text-[#a4b6d9]">Good morning, Attendance</p>
              <div className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#f0f5ff]">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#69efbe] shrink-0" />
                <span>Checked in 09:02</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setLeaveRequested((prev) => !prev)}
              className={`mt-3 w-full rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                leaveRequested
                  ? 'border-[#059669]/30 bg-[#093139] text-[#81f8d2]'
                  : 'border-white/10 bg-[#0a142c] text-[#f0f5ff] hover:border-[#5f8fff]'
              }`}
            >
              {leaveRequested ? 'Leave request queued' : 'Apply leave'}
            </button>
          </div>
        </div>

        <div className="mt-4 rounded-xl bg-[#07122c] p-3.5 text-white flex items-start gap-3">
          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#2153c9] text-white">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-mono font-semibold text-[#96baff]">Backbenchers Lab AI</p>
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
  const scope = useDemoMotion();
  return (
    <div ref={scope} className="demo-widget mt-5 rounded-xl border border-white/10 bg-[#0c1730] p-4 space-y-2.5">
      <Sample />
      {ERP_FLOW.map((s, idx) => (
        <div
          key={s.title} data-demo-row
          className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#0a142c] px-3 py-2 text-xs shadow-2xs"
        >
          <span className="flex items-center gap-2 font-medium text-[#f0f5ff]">
            <span className="font-mono text-[11px] font-semibold text-[#93baff]">0{idx + 1}</span>
            {s.title}
          </span>
          <span className="font-mono text-[11px] font-semibold text-[#69efbe]">{s.tag}</span>
        </div>
      ))}
    </div>
  );
}

export function BentoChatbotPreview() {
  const scope = useDemoMotion();
  return (
    <div ref={scope} className="demo-widget mt-5 rounded-xl border border-white/10 bg-[#142b57] p-4 text-xs space-y-2.5 text-white">
      <Sample />
      <div data-demo-row className="flex justify-end">
        <div className="rounded-xl rounded-tr-xs bg-white/10 px-3 py-2 text-white/90 max-w-[85%]">
          Price of the blue kurti?
        </div>
      </div>
      <div data-demo-row className="flex justify-start">
        <div className="rounded-xl rounded-tl-xs bg-[#2153c9] px-3 py-2 text-white max-w-[90%]">
          ৳1,250, sizes M, L, XL in stock. Should I reserve one for you?
        </div>
      </div>
      <div data-demo-row className="flex justify-end">
        <div lang="bn" className="rounded-xl rounded-tr-xs bg-white/10 px-3 py-2 text-white font-bengali">
          হ্যাঁ, L সাইজ
        </div>
      </div>
    </div>
  );
}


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
  const transcript = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = transcript.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [messages]);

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
    <div className="demo-widget rounded-2xl border border-white/15 bg-[#0b1731] p-4 sm:p-5 text-white shadow-2xl">
      <Sample />
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2153c9] text-white">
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

      <div ref={transcript} role="log" data-lenis-prevent aria-label={storeName} className={`mt-4 space-y-2.5 overflow-y-auto overscroll-contain ${compact ? 'h-[180px]' : 'h-[214px]'}`}>
        {messages.map((msg, idx) => (
          <div key={idx + msg.text}
            className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed ${
                msg.from === 'user'
                  ? 'bg-white/10 text-white rounded-tr-xs'
                  : 'bg-[#112349] border border-white/10 text-white/95 rounded-tl-xs'
              }`}
            >
              <Message text={msg.text} incoming={msg.from === 'bot'} />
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
            className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-white/80 hover:border-[#94bfff]/60 hover:text-white cursor-pointer text-left"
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
        className="mt-3 flex items-center gap-2 rounded-xl border border-white/15 bg-[#07122c] px-3 py-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type in Bangla or English…"
          aria-label="Test AI ShopBot chat"
          className="min-w-0 w-full bg-transparent text-sm text-white placeholder:text-white/65 focus:outline-none"
        />
        <button
          type="submit"
          aria-label={demo.send}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#2153c9] text-white hover:brightness-110 cursor-pointer"
        >
          <Send className="h-3.5 w-3.5" />
        </button>
      </form>

      <div className="mt-3 flex items-center justify-between text-[11px] text-[#abbcde]">
        <span>3 sec average reply time</span>
        <span className="font-mono font-semibold text-[#96baff]">+142 leads this week</span>
      </div>
    </div>
  );
}


export function ErpInventoryMockup() {
  const scope = useDemoMotion();
  const [selectedBranch, setSelectedBranch] = useState<'All' | 'Dhaka' | 'Ctg' | 'Sylhet'>('All');
  const [poCreated, setPoCreated] = useState(false);
  const table = useRef<HTMLTableElement>(null);
  const paused = useScrollDeferred(table);
  useGSAP(() => {
    if (!table.current || paused) return;
    gsap.from(table.current.querySelectorAll('tbody tr'), {
      y:M.distance.magneticPx, opacity:0, duration:M.duration.reveal, stagger:M.stagger.normal,
      ease:M.ease.gsap, clearProps:'opacity,transform',
      scrollTrigger:{ trigger:table.current, start:M.scroll.start, once:true },
    });
  }, { scope:table, dependencies:[paused,selectedBranch], revertOnUpdate:true });

  const visibleRows =
    selectedBranch === 'All'
      ? INVENTORY_ROWS
      : INVENTORY_ROWS.filter((r) => r.branch === selectedBranch);

  return (
    <div ref={scope} className="demo-widget rounded-2xl border border-white/10 bg-[#0a142c] shadow-2xl overflow-hidden min-w-0">
      <Sample />
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#101d3a] px-4 py-3">
        <span className="font-mono text-[11px] text-[#bbcaeb]">erp.yourcompany.com / inventory</span>
        <span className="font-mono text-[11px] text-[#69efbe]">Synced across 12 branches</span>
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {(['All', 'Dhaka', 'Ctg', 'Sylhet'] as const).map((b) => (
              <button
                key={b} aria-pressed={selectedBranch === b}
                type="button"
                onClick={() => setSelectedBranch(b)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium cursor-pointer ${
                  selectedBranch === b
                    ? 'bg-[#142b57] text-white'
                    : 'bg-[#17274a] text-[#bbcaeb] hover:text-[#f0f5ff]'
                }`}
              >
                {b === 'All' ? 'All branches' : b}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setPoCreated((p) => !p)}
            className="inline-flex items-center gap-1 rounded-lg bg-[#2153c9] px-2.5 py-1 text-xs font-semibold text-white cursor-pointer hover:brightness-105"
          >
            <Plus className="h-3.5 w-3.5" />
            {poCreated ? 'PO Drafted' : 'New PO'}
          </button>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2.5">
          <div className="rounded-xl bg-[#142856] border border-white/10 p-3">
            <p className="text-[11px] text-[#a4b6d9]">Stock value</p>
            <p className="mt-0.5 font-display text-base sm:text-lg font-semibold text-[#f0f5ff] tabular-nums">
              ৳84.2L
            </p>
          </div>
          <div className="rounded-xl bg-[#421d37] border border-[#FECACA]/60 p-3">
            <p className="text-[11px] text-[#ffacc0]">Low stock</p>
            <p className="mt-0.5 font-display text-base sm:text-lg font-semibold text-[#ffb1ba] tabular-nums">
              23 SKUs
            </p>
          </div>
          <div className="rounded-xl bg-[#101d39] border border-white/10 p-3">
            <p className="text-[11px] text-[#a4b6d9]">Branches</p>
            <p className="mt-0.5 font-display text-base sm:text-lg font-semibold text-[#f0f5ff] tabular-nums">
              12
            </p>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto rounded-xl border border-white/10">
          <table ref={table} className="w-full text-left text-xs">
            <thead className="bg-[#101d39] text-[#a4b6d9]">
              <tr>
                <th className="px-3 py-2 font-medium">Product</th>
                <th className="px-3 py-2 font-medium">Branch</th>
                <th className="px-3 py-2 font-medium text-right">Qty</th>
                <th className="px-3 py-2 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-[#f0f5ff]">
              {visibleRows.map((row) => (
                <tr key={row.product} className="hover:bg-[#0c1730]">
                  <td className="px-3 py-2.5 font-medium">{row.product}</td>
                  <td className="px-3 py-2.5 text-[#bbcaeb]">{row.branch}</td>
                  <td className="px-3 py-2.5 text-right font-mono tabular-nums">{row.qty}</td>
                  <td className="px-3 py-2.5 text-right">
                    <span
                      className={`font-mono font-semibold ${
                        row.status === 'Low' ? 'text-[#ffb1ba]' : 'text-[#69efbe]'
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
  const scope = useDemoMotion();
  const [payrollRan, setPayrollRan] = useState(false);
  const [approvedLeave, setApprovedLeave] = useState(false);
  const [reviewedOt, setReviewedOt] = useState(false);

  return (
    <div ref={scope} className="demo-widget rounded-2xl border border-white/10 bg-[#0a142c] shadow-2xl overflow-hidden min-w-0">
      <Sample />
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#101d3a] px-4 py-3">
        <span className="font-mono text-[11px] text-[#bbcaeb]">hrm.yourcompany.com / payroll</span>
        <span className="font-mono text-[11px] text-[#69efbe]">Checked in 09:02 · GPS verified</span>
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs text-[#a4b6d9]">Good morning, HR team</p>
            <p className="font-display text-sm font-semibold text-[#f0f5ff]">October payroll</p>
          </div>
          <button
            type="button"
            onClick={() => setPayrollRan((p) => !p)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
              payrollRan
                ? 'bg-[#066254] text-white'
                : 'bg-[#142b57] text-white hover:bg-[#2153c9]'
            }`}
          >
            {payrollRan ? 'Payroll Processed' : 'Run payroll'}
          </button>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2.5">
          <div className="rounded-xl bg-[#101d39] border border-white/10 p-3">
            <p className="text-[11px] text-[#a4b6d9]">Present today</p>
            <p className="mt-0.5 font-display text-base sm:text-lg font-semibold text-[#f0f5ff] tabular-nums">
              482 <span className="text-xs font-normal text-[#a4b6d9]">/510</span>
            </p>
          </div>
          <div className="rounded-xl bg-[#142856] border border-white/10 p-3">
            <p className="text-[11px] text-[#a4b6d9]">On leave</p>
            <p className="mt-0.5 font-display text-base sm:text-lg font-semibold text-[#93baff] tabular-nums">
              17
            </p>
          </div>
          <div className="rounded-xl bg-[#093139] border border-[#A7F3D0]/60 p-3">
            <p className="text-[11px] text-[#8cecd6]">Net payable</p>
            <p className="mt-0.5 font-display text-base sm:text-lg font-semibold text-[#81f8d2] tabular-nums">
              ৳96.8L
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-white/10 bg-[#101d3a] px-3.5 py-2.5 flex items-center justify-between text-xs">
          <span className="text-[#bbcaeb]">Attendance · last 14 days</span>
          <span className="font-mono font-semibold text-[#f0f5ff]">94.6%</span>
        </div>
        <div aria-hidden className="h-1 bg-white/10 rounded-full overflow-hidden">
          <div data-draw className="h-full w-[94.6%] rounded-full bg-blue-400"/>
        </div>

        <div className="mt-3 space-y-2">
          <div data-demo-row className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#0a142c] px-3.5 py-2.5 text-xs">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#152d62] font-mono text-[11px] font-semibold text-[#93baff]">
                FR
              </span>
              <span className="font-medium text-[#f0f5ff]">
                Farhana R. · Leave request · 2 days
              </span>
            </div>
            <button
              type="button"
              onClick={() => setApprovedLeave((p) => !p)}
              className={`shrink-0 rounded-md px-2.5 py-1 font-semibold cursor-pointer ${
                approvedLeave
                  ? 'bg-[#093139] text-[#81f8d2]'
                  : 'bg-[#142b57] text-white hover:bg-[#2153c9]'
              }`}
            >
              {approvedLeave ? 'Approved' : 'Approve'}
            </button>
          </div>

          <div data-demo-row className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#0a142c] px-3.5 py-2.5 text-xs">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#17274a] font-mono text-[11px] font-semibold text-[#bbcaeb]">
                MK
              </span>
              <span className="font-medium text-[#f0f5ff]">
                Mahmud K. · Overtime · 6h
              </span>
            </div>
            <button
              type="button"
              onClick={() => setReviewedOt((p) => !p)}
              className={`shrink-0 rounded-md border px-2.5 py-1 font-semibold cursor-pointer ${
                reviewedOt
                  ? 'border-[#059669]/30 bg-[#093139] text-[#81f8d2]'
                  : 'border-white/20 bg-[#0a142c] text-[#f0f5ff] hover:border-[#5f8fff]'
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
  const chart = useRef<HTMLDivElement>(null);
  const paused = useScrollDeferred(chart);
  useGSAP(() => {
    if (!chart.current || paused) return;
    gsap.from(chart.current.children, {
      scaleY:0, transformOrigin:'bottom', ease:M.ease.gsap, duration:M.duration.reveal, stagger:M.stagger.tight,
      scrollTrigger:{ trigger:chart.current, start:M.scroll.start, once:true },
    });
  }, { scope:chart, dependencies:[paused], revertOnUpdate:true });
  return (
    <div className="demo-widget rounded-2xl border border-white/10 bg-[#0a142c] shadow-2xl overflow-hidden">
      <Sample />
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#101d3a] px-4 py-3">
        <span className="font-mono text-[11px] text-[#bbcaeb]">app.yourcompany.com / overview</span>
        <span className="font-mono text-[11px] font-semibold text-[#69efbe]">99.9% uptime</span>
      </div>
      <div className="p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between">
          <p className="font-display text-sm font-semibold text-[#f0f5ff]">Overview</p>
          <span className="rounded-lg bg-[#142b57] px-2.5 py-1 text-xs font-medium text-white">
            + New customer
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          <div className="rounded-xl bg-[#142856] p-3">
            <p className="text-[11px] text-[#a4b6d9]">MRR</p>
            <p className="mt-0.5 font-display text-lg font-semibold text-[#f0f5ff] tabular-nums">$18.4k</p>
          </div>
          <div className="rounded-xl bg-[#101d39] p-3">
            <p className="text-[11px] text-[#a4b6d9]">Active users</p>
            <p className="mt-0.5 font-display text-lg font-semibold text-[#f0f5ff] tabular-nums">2,341</p>
          </div>
          <div className="rounded-xl bg-[#101d39] p-3">
            <p className="text-[11px] text-[#a4b6d9]">Tickets</p>
            <p className="mt-0.5 font-display text-lg font-semibold text-[#93baff] tabular-nums">14</p>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 p-3.5">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="text-[#bbcaeb]">Signups · last 8 weeks</span>
            <span className="font-mono font-semibold text-[#69efbe]">+18%</span>
          </div>
          <div ref={chart} className="flex items-end gap-1.5 h-16">
            {[42, 48, 45, 58, 63, 72, 81, 95].map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%` }}
                className={`flex-1 rounded-t-sm ${i === 7 ? 'bg-[#2153c9]' : 'bg-[#3970dc]/60'}`}
              />
            ))}
          </div>
        </div>

        <div className="divide-y divide-white/10 rounded-xl border border-white/10 text-xs">
          <div className="flex items-center justify-between px-3.5 py-2.5">
            <span className="font-medium text-[#f0f5ff]">Meghna Traders</span>
            <span className="text-[#a4b6d9]">Pro · <strong className="text-[#69efbe]">Active</strong></span>
          </div>
          <div className="flex items-center justify-between px-3.5 py-2.5">
            <span className="font-medium text-[#f0f5ff]">Delta Pharma</span>
            <span className="text-[#a4b6d9]">Team · <strong className="text-[#ffcf72]">Trial</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MobileAppMockup() {
  const scope = useDemoMotion();
  return (
    <div ref={scope} className="demo-widget mx-auto w-full max-w-[340px] rounded-[28px] border-[6px] border-[#0F172A] bg-[#0a142c] p-4 shadow-2xl">
      <Sample />
      <div className="flex items-center justify-between text-[11px] text-[#a4b6d9] pb-3 border-b border-white/10">
        <span className="flex items-center gap-1 font-medium text-[#f0f5ff]">
          <MapPin className="h-3.5 w-3.5 text-[#93baff]" />
          Deliver to Banani, Dhaka
        </span>
        <span className="flex items-center gap-0.5 font-mono font-semibold text-[#f0f5ff]">
          <Star className="h-3 w-3 fill-[#F59E0B] text-[#F59E0B]" />
          4.8
        </span>
      </div>

      <div className="mt-3 rounded-xl bg-[#101d39] border border-white/10 px-3 py-2 text-xs text-[#a0b7df]">
        Search food, groceries…
      </div>

      <div data-demo-row className="mt-3 rounded-xl bg-[#142b57] p-3.5 text-white">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold">Order #4821</span>
          <span className="font-mono text-[#96baff]">On the way</span>
        </div>
        <div className="mt-2 flex items-center gap-2 text-xs text-white/80">
          <Truck className="h-4 w-4 text-[#34D399]" />
          <span>Rider · 8 min away</span>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-xl border border-white/10 p-2.5">
          <p className="text-[11px] text-[#a4b6d9]">Payment</p>
          <p className="mt-0.5 font-semibold text-[#f0f5ff]">bKash / Nagad</p>
        </div>
        <div className="rounded-xl border border-white/10 p-2.5">
          <p className="text-[11px] text-[#a4b6d9]">Stores</p>
          <p className="mt-0.5 font-semibold text-[#f0f5ff]">Play & App Store</p>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between rounded-xl bg-gradient-to-r from-[#1752d7] to-[#224fc5] px-4 py-2.5 text-xs font-semibold text-white">
        <span>Checkout · ৳1,240</span>
        <ArrowRight className="h-4 w-4" />
      </div>
    </div>
  );
}

export function AiAgentMockup() {
  const scope = useDemoMotion();

  return (
    <div ref={scope} className="demo-widget rounded-2xl border border-white/10 bg-[#07122c] p-5 text-white shadow-2xl">
      <Sample />
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div>
          <p className="text-sm font-semibold text-white">Order Agent</p>
          <p className="text-[11px] font-mono text-[#34D399]">Running · 214 tasks today</p>
        </div>
        <span className="rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-mono text-[#96baff]">
          Auto
        </span>
      </div>

      <div className="mt-4 space-y-2.5">
        {AGENT_STEPS.map((s, idx) => {
          const Icon = [Mail, FileText, Package, Check, Users][idx];
          return (
            <div
              key={s.label} data-demo-row
              className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#0b1731] px-3.5 py-2.5 text-xs"
            >
              <span className="flex items-center gap-2.5 text-white/90">
                <Icon className="h-3.5 w-3.5 text-[#96baff] shrink-0" />
                {s.label}
              </span>
              <span className="font-mono text-[11px] text-[#abbcde] shrink-0">{s.tag}</span>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-between rounded-xl bg-white/5 px-3.5 py-2.5 text-xs">
        <span className="text-[#abbcde]">Manual processing vs Agent</span>
        <span className="font-mono font-semibold text-[#96baff]">4 min → 20 sec per order</span>
      </div>
    </div>
  );
}

export function WebsiteShowcaseMockup() {
  const scope = useDemoMotion();
  return (
    <div ref={scope} className="demo-widget rounded-2xl border border-white/10 bg-[#0a142c] shadow-2xl overflow-hidden">
      <Sample />
      <div className="flex items-center justify-between border-b border-white/10 bg-[#101d3a] px-4 py-3">
        <span className="font-mono text-[11px] text-[#bbcaeb]">yourbrand.com</span>
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#69efbe]">
          <ShieldCheck className="h-3.5 w-3.5" />
          SSL & SEO Ready
        </span>
      </div>

      <div className="p-5 space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-white/10 bg-[#142856] p-4">
            <p className="text-xs font-medium text-[#bbcaeb]">CMS website</p>
            <p className="mt-1 font-display text-2xl font-semibold text-[#f0f5ff] tabular-nums">$300</p>
            <p className="mt-1 text-[11px] text-[#a4b6d9]">WordPress, Shopify, Webflow</p>
          </div>
          <div className="rounded-xl border border-[#5f8fff]/30 bg-[#142b57] p-4 text-white">
            <p className="text-xs font-medium text-white/75">Custom coded</p>
            <p className="mt-1 font-display text-2xl font-semibold text-[#96baff] tabular-nums">$800</p>
            <p className="mt-1 text-[11px] text-white/65">Built from scratch</p>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 p-3.5 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 font-medium text-[#f0f5ff]">
              <Smartphone className="h-3.5 w-3.5 text-[#93baff]" />
              Core Web Vitals & Mobile Speed
            </span>
            <span className="font-mono font-semibold text-[#69efbe]">99 / 100</span>
          </div>
          <div className="h-2 w-full rounded-full bg-[#17274a] overflow-hidden">
            <div data-draw className="h-full w-[99%] rounded-full bg-gradient-to-r from-[#1752d7] to-[#224fc5]" />
          </div>
          <div className="flex items-center justify-between text-[11px] text-[#a4b6d9]">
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
