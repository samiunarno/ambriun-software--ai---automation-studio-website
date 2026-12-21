'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, CircleAlert, MailCheck } from 'lucide-react';
import { formCopy as copy } from '@/content/form';
import { site } from '@/config/site';
import { contactSchema, type ContactInput } from '@/lib/contact';
import { track } from '@/lib/events';
import styles from './ContactForm.module.css';

const fields = [
  { name: 'name', type: 'text', autoComplete: 'name' },
  { name: 'email', type: 'email', autoComplete: 'email' },
  { name: 'company', type: 'text', autoComplete: 'organization' },
  { name: 'website', type: 'text', autoComplete: 'url' },
  { name: 'product', type: 'text', autoComplete: 'off' },
  { name: 'whatsapp', type: 'tel', autoComplete: 'tel' },
] as const;

type Errors = Partial<Record<keyof ContactInput, string[]>>;

function values(form: HTMLFormElement) {
  const data = new FormData(form);
  return { ...Object.fromEntries(data), consent: data.has('consent') };
}

function failure(status: number) {
  if (status === 429) return copy.rateLimited;
  if (status === 400) return copy.invalid;
  if (status === 503) return copy.unavailable;
  return copy.failed;
}

export function ContactForm() {
  const prefix = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [problem, setProblem] = useState('');
  const [status, setStatus] = useState<'ready' | 'sending' | 'received'>('ready');
  const success = useRef<HTMLDivElement>(null);
  const pending = status === 'sending';

  useEffect(() => {
    if (status === 'received') success.current?.focus();
  }, [status]);

  function identify(name: keyof ContactInput) {
    return {
      name,
      id: `${prefix}-${name}`,
      'aria-invalid': Boolean(errors[name]),
      'aria-describedby': errors[name] ? `${prefix}-${name}-error` : undefined,
    };
  }

  function error(name: keyof ContactInput) {
    return errors[name] && (
      <span id={`${prefix}-${name}-error`} className={styles.error}>
        <CircleAlert size={16} aria-hidden />{errors[name]?.[0]}
      </span>
    );
  }

  function recheck(event: FormEvent<HTMLFormElement>) {
    if (problem) setProblem('');
    if (Object.keys(errors).length === 0) return;
    const result = contactSchema.safeParse(values(event.currentTarget));
    setErrors(result.success ? {} : result.error.flatten().fieldErrors);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const result = contactSchema.safeParse(values(form));
    setProblem('');
    if (!result.success) {
      const invalid = result.error.flatten().fieldErrors;
      setErrors(invalid);
      const first = form.elements.namedItem(Object.keys(invalid)[0]);
      if (first instanceof HTMLElement) first.focus();
      return;
    }
    setErrors({});
    setStatus('sending');
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 30_000);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(result.data),
        signal: controller.signal,
      });
      if (!response.ok || (await response.json()).ok !== true) {
        setProblem(failure(response.status));
        setStatus('ready');
        return;
      }
    } catch {
      setProblem(copy.failed);
      setStatus('ready');
      return;
    } finally {
      clearTimeout(timer);
    }
    setStatus('received');
    track('form_submit');
  }

  if (status === 'received') {
    return (
      <div className={styles.success} tabIndex={-1} ref={success} role="status">
        <MailCheck size={32} strokeWidth={1.5} aria-hidden />
        <h3>{copy.success}</h3>
        <p>{copy.next}</p>
      </div>
    );
  }

  return (
    <form className={styles.form} aria-label={copy.label} aria-busy={pending}
      action="/api/contact" method="post" noValidate onChange={recheck} onSubmit={submit}>
      <fieldset disabled={pending} className={styles.grid}>
        <legend className="sr-only">{copy.label}</legend>
        {fields.map(({name, type, autoComplete}) => (
          <div className={styles.field} key={name}>
            <label htmlFor={identify(name).id}>{copy.fields[name]}</label>
            <input {...identify(name)} type={type} autoComplete={autoComplete}
              inputMode={name === 'website' ? 'url' : undefined}
              placeholder={name in copy.hints ? copy.hints[name as keyof typeof copy.hints] : undefined}
              required={name !== 'whatsapp'} />
            {error(name)}
          </div>
        ))}
        <div className={styles.field}>
          <label htmlFor={identify('message').id}>{copy.fields.message}</label>
          <textarea {...identify('message')} required rows={3} placeholder={copy.hints.message} />
          {error('message')}
        </div>
        <div hidden aria-hidden>
          <label htmlFor={identify('honeypot').id}>{copy.fields.honeypot}</label>
          <input {...identify('honeypot')} tabIndex={-1} type="text" autoComplete="off" />
        </div>
        <div className={styles.consent}>
          <input {...identify('consent')} type="checkbox" required />
          <span>
            <label htmlFor={identify('consent').id}>{copy.consent} </label>
            <Link href="/privacy" className="text-link">{copy.privacy}</Link>.
          </span>
          {error('consent')}
        </div>
      </fieldset>
      {problem && <p role="alert" className={styles.error}><CircleAlert size={16} aria-hidden />{problem}</p>}
      <button className="button" type="submit" disabled={pending}>
        {pending ? copy.pending : site.cta}
        {!pending && <ArrowUpRight aria-hidden size={18} />}
      </button>
      <span role="status" className="sr-only">{pending && copy.pending}</span>
    </form>
  );
}
