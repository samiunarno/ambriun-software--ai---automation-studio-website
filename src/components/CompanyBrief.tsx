'use client';

import { ChevronDown, FilePlus2, Plus } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { contact } from '@/content/contact';
import s from './Company.module.css';

const options = [
  { name: 'service', label: contact.service, values: contact.services },
  { name: 'budget', label: contact.budget, values: contact.budgets },
  { name: 'timeline', label: contact.timeline, values: contact.timelines },
] as const;

export function CompanyBrief() {
  const container = useRef<HTMLDetailsElement>(null);
  const [added, setAdded] = useState('');
  const [selected, setSelected] = useState({ service: '', budget: '', timeline: '', nda: false });

  useEffect(() => {
    const details = container.current;
    const requested = new URLSearchParams(location.search).get('need')?.toLowerCase();
    const match = contact.services.find(name => name.toLowerCase() === requested);
    if (details && match) {
      details.open = true;
      setSelected(previous => ({ ...previous, service: match }));
    }
  }, []);

  const lines = options.flatMap(({name, label}) =>
    selected[name] ? [label + ' — ' + selected[name]] : []
  );
  if (selected.nda) lines.push(contact.nda);

  function apply() {
    const input = document.querySelector<HTMLTextAreaElement>('#book textarea[name=message]');
    if (!input || !lines.length) return;
    const brief = lines.join('\n');
    const original = input.value;
    const updated = added && original.includes(added)
      ? original.replace(added, brief)
      : [original.trimEnd(), brief].filter(Boolean).join('\n\n');
    input.value = updated;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    setAdded(brief);
    input.focus();
    input.setSelectionRange(updated.length, updated.length);
  }

  return (
    <details ref={container} className={s.brief}>
      <summary>
        <FilePlus2 aria-hidden size={18} />{contact.brief}<ChevronDown aria-hidden size={18} />
      </summary>
      <div>
        <p>{contact.help}</p>
        {options.map(({name, label, values}) => (
          <label key={name}>
            {label}
            <select value={selected[name]} onChange={event => setSelected({...selected, [name]: event.target.value})}>
              <option value="">{contact.undecided}</option>
              {values.map(value => <option key={value}>{value}</option>)}
            </select>
          </label>
        ))}
        <label className={s.check}>
          <input type="checkbox" checked={selected.nda} onChange={event => setSelected({...selected, nda: event.target.checked})} />
          {contact.nda}
        </label>
        <button type="button" className="text-link" disabled={!lines.length} onClick={apply}>
          <Plus size={16} aria-hidden />{added ? contact.update : contact.add}
        </button>
      </div>
    </details>
  );
}
