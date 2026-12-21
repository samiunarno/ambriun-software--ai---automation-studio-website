import { demoCopy, leadFields } from '../../content/demo.ts';
import type { Lead } from './demo.ts';

function csvCell(text: string) {
  const value = /^[\s\uFEFF]*[=+@-]/u.test(text) ? "'" + text : text;
  return '"' + value.replaceAll('"', '""') + '"';
}

export function exportLead(lead: Lead) {
  const headers = leadFields.map(key => demoCopy.labels[key]);
  const values = leadFields.map(key => lead[key] ?? '');
  return '\uFEFF' + [headers, values].map(row => row.map(csvCell).join(',')).join('\r\n') + '\r\n';
}
