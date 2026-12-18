import React from 'react';
import {
  BarChart3,
  Clock,
  Cpu,
  Database,
  Globe,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react';

interface TechBadgeProps {
  name: string;
  size?: 'sm' | 'md';
}

const TECH_STYLE_MAP: Record<string, { short: string; bg: string; fg: string }> = {
  React: { short: 'Re', bg: 'bg-[#E0F2FE]', fg: 'text-[#0284C7]' },
  'Next.js': { short: 'N', bg: 'bg-[#0F172A]', fg: 'text-white' },
  'Node.js': { short: 'JS', bg: 'bg-[#DCFCE7]', fg: 'text-[#15803D]' },
  Go: { short: 'Go', bg: 'bg-[#CFFAFE]', fg: 'text-[#0E7490]' },
  Laravel: { short: 'Lv', bg: 'bg-[#FEE2E2]', fg: 'text-[#DC2626]' },
  'Laravel (PHP)': { short: 'Lv', bg: 'bg-[#FEE2E2]', fg: 'text-[#DC2626]' },
  Flutter: { short: 'Fl', bg: 'bg-[#DBEAFE]', fg: 'text-[#1D4ED8]' },
  TypeScript: { short: 'TS', bg: 'bg-[#DBEAFE]', fg: 'text-[#1E40AF]' },
  Docker: { short: 'Dk', bg: 'bg-[#E0F2FE]', fg: 'text-[#0369A1]' },
  'React Native': { short: 'RN', bg: 'bg-[#E0F2FE]', fg: 'text-[#0284C7]' },
  PostgreSQL: { short: 'Pg', bg: 'bg-[#E0E7FF]', fg: 'text-[#3730A3]' },
  'PostgreSQL · MySQL': { short: 'DB', bg: 'bg-[#E0E7FF]', fg: 'text-[#3730A3]' },
  MongoDB: { short: 'Mg', bg: 'bg-[#DCFCE7]', fg: 'text-[#166534]' },
  AWS: { short: 'AWS', bg: 'bg-[#FFEDD5]', fg: 'text-[#C2410C]' },
  'AWS · On-premise': { short: 'AWS', bg: 'bg-[#FFEDD5]', fg: 'text-[#C2410C]' },
  OpenAI: { short: 'AI', bg: 'bg-[#0F172A]', fg: 'text-white' },
  'OpenAI GPT': { short: 'GPT', bg: 'bg-[#0F172A]', fg: 'text-white' },
  'Anthropic Claude': { short: 'Cl', bg: 'bg-[#FEF3C7]', fg: 'text-[#B45309]' },
  'Google Gemini': { short: 'Gm', bg: 'bg-[#DBEAFE]', fg: 'text-[#1D4ED8]' },
  LangChain: { short: 'Lc', bg: 'bg-[#ECFDF5]', fg: 'text-[#047857]' },
  Redis: { short: 'Rd', bg: 'bg-[#FEE2E2]', fg: 'text-[#B91C1C]' },
  Firebase: { short: 'Fb', bg: 'bg-[#FEF3C7]', fg: 'text-[#D97706]' },
  PHP: { short: 'PHP', bg: 'bg-[#E0E7FF]', fg: 'text-[#4338CA]' },
  MySQL: { short: 'SQL', bg: 'bg-[#E0F2FE]', fg: 'text-[#0369A1]' },
  WooCommerce: { short: 'Woo', bg: 'bg-[#F3E8FF]', fg: 'text-[#7E22CE]' },
  'Tailwind CSS': { short: 'Tw', bg: 'bg-[#CFFAFE]', fg: 'text-[#0891B2]' },
  'Vue.js': { short: 'Vue', bg: 'bg-[#DCFCE7]', fg: 'text-[#15803D]' },
  Dart: { short: 'Dt', bg: 'bg-[#DBEAFE]', fg: 'text-[#0369A1]' },
};

export function TechLogoBadge({ name, size = 'md' }: TechBadgeProps) {
  const token = TECH_STYLE_MAP[name];
  const dims = size === 'sm' ? 'h-8 w-8 text-[11px]' : 'h-9 w-9 text-[12px]';

  if (token) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-lg font-mono font-bold tracking-tight shrink-0 ${dims} ${token.bg} ${token.fg}`}
        aria-hidden="true"
      >
        {token.short}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center justify-center rounded-lg bg-[#FFF0E5] text-[#FC5200] font-mono font-bold shrink-0 ${dims}`}
      aria-hidden="true"
    >
      <Cpu className="h-4 w-4" />
    </span>
  );
}

export function InsightCoverArt({
  theme,
  className = '',
}: {
  theme: 'go-php' | 'custom-saas' | 'growth-web' | 'hr-ai' | 'outgrown-manual';
  className?: string;
}) {
  if (theme === 'growth-web') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-[#FFF5ED] via-[#FFFFFF] to-[#FFE7D4] p-6 flex flex-col justify-between ${className}`}
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#B53C00]">
            <Globe className="h-3.5 w-3.5 text-[#FC5200]" />
            CONVERSION ENGINE
          </span>
          <span className="font-mono text-xs font-semibold text-[#059669]">+42% LEADS</span>
        </div>
        <div className="my-auto rounded-xl border border-black/10 bg-white/95 p-4 shadow-sm">
          <div className="flex items-center justify-between text-xs text-[#64748B] mb-2">
            <span>LCP Speed</span>
            <span className="font-mono font-semibold text-[#0F172A]">0.9s</span>
          </div>
          <div className="h-2 w-full rounded-full bg-[#F1F5F9] overflow-hidden mb-3">
            <div className="h-full w-[94%] rounded-full bg-gradient-to-r from-[#FD7705] to-[#FC5200]" />
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg bg-[#FFF8F3] p-2">
              <p className="font-mono text-xs font-bold text-[#0F172A]">99</p>
              <p className="text-[10px] text-[#64748B]">SEO</p>
            </div>
            <div className="rounded-lg bg-[#FFF8F3] p-2">
              <p className="font-mono text-xs font-bold text-[#0F172A]">24/7</p>
              <p className="text-[10px] text-[#64748B]">WhatsApp</p>
            </div>
            <div className="rounded-lg bg-[#FFF8F3] p-2">
              <p className="font-mono text-xs font-bold text-[#FC5200]">4.8%</p>
              <p className="text-[10px] text-[#64748B]">CVR</p>
            </div>
          </div>
        </div>
        <p className="text-[11px] font-mono text-[#64748B]">WEB ARCHITECTURE</p>
      </div>
    );
  }

  if (theme === 'hr-ai') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#171717] to-[#26140A] p-6 flex flex-col justify-between text-white ${className}`}
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#FD7705]">
            <Clock className="h-3.5 w-3.5" />
            ATTENDANCE + PAYROLL
          </span>
          <span className="font-mono text-xs text-emerald-400">94.6% SYNCED</span>
        </div>
        <div className="my-auto space-y-2.5">
          <div className="rounded-lg border border-white/10 bg-white/5 px-3.5 py-2.5 flex items-center justify-between">
            <span className="text-xs text-white/80">Biometric Punch Logs</span>
            <span className="font-mono text-xs font-semibold text-[#FD7705]">482 / 510</span>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/5 px-3.5 py-2.5 flex items-center justify-between">
            <span className="text-xs text-white/80">Payroll Run Time</span>
            <span className="font-mono text-xs font-semibold text-emerald-400">12 mins</span>
          </div>
        </div>
        <p className="text-[11px] font-mono text-white/50">HRM AUTOMATION</p>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-[#FFF8F3] via-[#FFF0E5] to-[#FFE1CC] p-6 flex flex-col justify-between ${className}`}
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#B53C00]">
          <Workflow className="h-3.5 w-3.5 text-[#FC5200]" />
          OPERATIONS SCALE
        </span>
        <span className="font-mono text-xs font-semibold text-[#0F172A]">ZERO MANUAL COPY</span>
      </div>
      <div className="my-auto grid grid-cols-2 gap-2.5">
        {[
          { icon: Database, label: 'Live Stock' },
          { icon: BarChart3, label: 'Instant P&L' },
          { icon: Sparkles, label: 'AI Replies' },
          { icon: ShieldCheck, label: 'Audit Logs' },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="rounded-xl border border-black/10 bg-white/95 p-3 flex items-center gap-2 shadow-sm">
              <Icon className="h-4 w-4 text-[#FC5200] shrink-0" />
              <span className="text-xs font-medium text-[#0F172A]">{item.label}</span>
            </div>
          );
        })}
      </div>
      <p className="text-[11px] font-mono text-[#64748B]">SYSTEMS ARCHITECTURE</p>
    </div>
  );
}
