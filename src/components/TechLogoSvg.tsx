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
  React: { short: 'Re', bg: 'bg-[#E0F2FE]', fg: 'text-[#03649B]' },
  'Next.js': { short: 'N', bg: 'bg-[#0F172A]', fg: 'text-white' },
  'Node.js': { short: 'JS', bg: 'bg-[#DCFCE7]', fg: 'text-[#146631]' },
  Go: { short: 'Go', bg: 'bg-[#CFFAFE]', fg: 'text-[#0E7490]' },
  Laravel: { short: 'Lv', bg: 'bg-[#FEE2E2]', fg: 'text-[#B82020]' },
  'Laravel (PHP)': { short: 'Lv', bg: 'bg-[#FEE2E2]', fg: 'text-[#B82020]' },
  Flutter: { short: 'Fl', bg: 'bg-[#DBEAFE]', fg: 'text-[#1D4ED8]' },
  TypeScript: { short: 'TS', bg: 'bg-[#DBEAFE]', fg: 'text-[#1E40AF]' },
  Docker: { short: 'Dk', bg: 'bg-[#E0F2FE]', fg: 'text-[#0369A1]' },
  'React Native': { short: 'RN', bg: 'bg-[#E0F2FE]', fg: 'text-[#03649B]' },
  PostgreSQL: { short: 'Pg', bg: 'bg-[#E0E7FF]', fg: 'text-[#3730A3]' },
  'PostgreSQL · MySQL': { short: 'DB', bg: 'bg-[#E0E7FF]', fg: 'text-[#3730A3]' },
  MongoDB: { short: 'Mg', bg: 'bg-[#DCFCE7]', fg: 'text-[#166534]' },
  AWS: { short: 'AWS', bg: 'bg-[#FFEDD5]', fg: 'text-[#9B380D]' },
  'AWS · On-premise': { short: 'AWS', bg: 'bg-[#FFEDD5]', fg: 'text-[#9B380D]' },
  OpenAI: { short: 'AI', bg: 'bg-[#0F172A]', fg: 'text-white' },
  'OpenAI GPT': { short: 'GPT', bg: 'bg-[#0F172A]', fg: 'text-white' },
  'Anthropic Claude': { short: 'Cl', bg: 'bg-[#FEF3C7]', fg: 'text-[#8D410F]' },
  'Google Gemini': { short: 'Gm', bg: 'bg-[#DBEAFE]', fg: 'text-[#1D4ED8]' },
  LangChain: { short: 'Lc', bg: 'bg-[#ECFDF5]', fg: 'text-[#047857]' },
  Redis: { short: 'Rd', bg: 'bg-[#FEE2E2]', fg: 'text-[#B91C1C]' },
  Firebase: { short: 'Fb', bg: 'bg-[#FEF3C7]', fg: 'text-[#8C4603]' },
  PHP: { short: 'PHP', bg: 'bg-[#E0E7FF]', fg: 'text-[#4338CA]' },
  MySQL: { short: 'SQL', bg: 'bg-[#E0F2FE]', fg: 'text-[#0369A1]' },
  WooCommerce: { short: 'Woo', bg: 'bg-[#F3E8FF]', fg: 'text-[#7E22CE]' },
  'Tailwind CSS': { short: 'Tw', bg: 'bg-[#CFFAFE]', fg: 'text-[#0F6477]' },
  'Vue.js': { short: 'Vue', bg: 'bg-[#DCFCE7]', fg: 'text-[#146631]' },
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
        className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-[#071127] via-[#0A1730] to-[#153574] p-6 flex flex-col justify-between ${className}`}
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#a7c5ff]">
            <Globe className="h-3.5 w-3.5 text-[#90b1ff]" />
            CONVERSION ENGINE
          </span>
          <span className="font-mono text-xs font-semibold text-[#6adfaf]">+42% LEADS</span>
        </div>
        <div className="my-auto rounded-xl border border-white/10 bg-white/5 p-4 shadow-sm">
          <div className="flex items-center justify-between text-xs text-[#aec3e5] mb-2">
            <span>LCP Speed</span>
            <span className="font-mono font-semibold text-[#edf5ff]">0.9s</span>
          </div>
          <div className="h-2 w-full rounded-full bg-[#192950] overflow-hidden mb-3">
            <div className="h-full w-[94%] rounded-full bg-gradient-to-r from-[#628dff] to-[#90b1ff]" />
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg bg-[#102046] p-2">
              <p className="font-mono text-xs font-bold text-[#edf5ff]">99</p>
              <p className="text-[10px] text-[#aec3e5]">SEO</p>
            </div>
            <div className="rounded-lg bg-[#102046] p-2">
              <p className="font-mono text-xs font-bold text-[#edf5ff]">24/7</p>
              <p className="text-[10px] text-[#aec3e5]">WhatsApp</p>
            </div>
            <div className="rounded-lg bg-[#102046] p-2">
              <p className="font-mono text-xs font-bold text-[#90b1ff]">4.8%</p>
              <p className="text-[10px] text-[#aec3e5]">CVR</p>
            </div>
          </div>
        </div>
        <p className="text-[11px] font-mono text-[#aec3e5]">WEB ARCHITECTURE</p>
      </div>
    );
  }

  if (theme === 'hr-ai') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-[#081126] via-[#14234a] to-[#0c1529] p-6 flex flex-col justify-between text-white ${className}`}
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#92baff]">
            <Clock className="h-3.5 w-3.5" />
            ATTENDANCE + PAYROLL
          </span>
          <span className="font-mono text-xs text-emerald-400">94.6% SYNCED</span>
        </div>
        <div className="my-auto space-y-2.5">
          <div className="rounded-lg border border-white/10 bg-white/5 px-3.5 py-2.5 flex items-center justify-between">
            <span className="text-xs text-white/80">Biometric Punch Logs</span>
            <span className="font-mono text-xs font-semibold text-[#92baff]">482 / 510</span>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/5 px-3.5 py-2.5 flex items-center justify-between">
            <span className="text-xs text-white/80">Payroll Run Time</span>
            <span className="font-mono text-xs font-semibold text-emerald-400">12 mins</span>
          </div>
        </div>
        <p className="text-[11px] font-mono text-white/75">HRM AUTOMATION</p>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-[#102046] via-[#081126] to-[#13346C] p-6 flex flex-col justify-between ${className}`}
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#a7c5ff]">
          <Workflow className="h-3.5 w-3.5 text-[#90b1ff]" />
          OPERATIONS SCALE
        </span>
        <span className="font-mono text-xs font-semibold text-[#edf5ff]">ZERO MANUAL COPY</span>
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
            <div key={item.label} className="rounded-xl border border-white/10 bg-white/5 p-3 flex items-center gap-2 shadow-sm">
              <Icon className="h-4 w-4 text-[#90b1ff] shrink-0" />
              <span className="text-xs font-medium text-[#edf5ff]">{item.label}</span>
            </div>
          );
        })}
      </div>
      <p className="text-[11px] font-mono text-[#aec3e5]">SYSTEMS ARCHITECTURE</p>
    </div>
  );
}
