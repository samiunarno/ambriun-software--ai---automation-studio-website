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

// Local Simple Icons 13.21.0 masks keep the two animated rails lightweight.
const icons: Record<string, [string, string]> = {
  'React': ['react', '#61dafb'],
  'Next.js': ['nextdotjs', '#e0ebff'],
  'Node.js': ['nodedotjs', '#7bd85b'],
  'Go': ['go', '#23c6eb'],
  'Laravel': ['laravel', '#ff645a'],
  'Flutter': ['flutter', '#54c5ff'],
  'TypeScript': ['typescript', '#499cff'],
  'Docker': ['docker', '#38a2ff'],
  'PostgreSQL': ['postgresql', '#79bbfb'],
  'MongoDB': ['mongodb', '#51cb69'],
  'AWS': ['amazonwebservices', '#ffad32'],
  'OpenAI': ['openai', '#50e0bc'],
  'Anthropic Claude': ['anthropic', '#f89a75'],
  'Google Gemini': ['googlegemini', '#a796ff'],
  'LangChain': ['langchain', '#81d8c0'],
  'Redis': ['redis', '#ff5d53'],
  'Firebase': ['firebase', '#ffa727'],
  'PHP': ['php', '#a7aef9'],
  'MySQL': ['mysql', '#66c2fa'],
  'WooCommerce': ['woocommerce', '#c298ff'],
  'Tailwind CSS': ['tailwindcss', '#41d6fa'],
  'Vue.js': ['vuedotjs', '#4edfa8'],
  'Dart': ['dart', '#42bafa'],
  'React Native': ['react', '#61dafb'],
  'Laravel (PHP)': ['laravel', '#ff645a'],
  'AWS · On-premise': ['amazonwebservices', '#ffad32'],
  'PostgreSQL · MySQL': ['postgresql', '#79bbfb'],
};

export function TechLogoBadge({ name, size = 'md' }: TechBadgeProps) {
  const icon = icons[name];
  if (!icon) return <Cpu size={24} aria-hidden />;
  return <span className="tech-symbol" data-size={size} aria-hidden
    style={{ '--logo': 'url(/tech/' + icon[0] + '.svg)', '--ink': icon[1] } as React.CSSProperties} />;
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
