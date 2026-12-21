'use client';

import React, { useState } from 'react';
import { Check, Link2 } from 'lucide-react';

export function InsightCopyButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button" aria-live="polite"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 rounded-xl border min-h-11 border-white/20 bg-transparent px-3.5 py-2 text-xs font-semibold hover:border-violet-400 transition-colors cursor-pointer"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-300" />
          Copied
        </>
      ) : (
        <>
          <Link2 className="h-3.5 w-3.5 accent" />
          Copy link
        </>
      )}
    </button>
  );
}
