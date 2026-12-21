'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Check, Factory, MailCheck, RotateCcw, Store, Table2, BriefcaseBusiness } from 'lucide-react';
import { businesses, demoCopy as copy, leadFields, type Business } from '@/content/demo';
import { exportLead } from '@/lib/exportLead';
import { assistant, nextField, sampleAnswer, type Lead } from '@/lib/demo';
import { track } from '@/lib/events';
import { Mark } from './Brand';
import styles from './LiveDemo.module.css';

const businessIcons = [Factory, Store, BriefcaseBusiness];

export function LiveDemo() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const selectPreset = () => {
      const key = new URLSearchParams(window.location.search).get('business');
      const preset = businesses.findIndex(business => business.id === key);
      if (preset >= 0) setIndex(preset);
    };
    selectPreset();
    window.addEventListener('popstate', selectPreset);
    return () => window.removeEventListener('popstate', selectPreset);
  }, []);
  return (
    <div className={styles.demo}>
      <div className={styles.choices} role="group" aria-label={copy.businesses}>
        {businesses.map(({ name }, i) => {
          const Icon = businessIcons[i];
          return (
            <button type="button" key={name} aria-pressed={index === i} onClick={() => setIndex(i)}>
              <Icon size={18} aria-hidden />{name}
            </button>
          );
        })}
      </div>
      <Conversation business={businesses[index]} key={index} />
      <div className={styles.notes}>
        <p>{copy.note}</p>
        <p>{copy.privacy}</p>
      </div>
    </div>
  );
}

type Message = { author: 'buyer' | 'assistant'; text: string };

function Conversation({ business }: { business: Business }) {
  const [lead, setLead] = useState<Lead>({});
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState('');
  const [typing, setTyping] = useState(false);
  const [failed, setFailed] = useState(false);
  const request = useRef<AbortController | null>(null);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const reset = useRef<HTMLButtonElement>(null);
  const started = messages.length > 0;
  const field = nextField(lead);
  const sample = field && started && !typing && !failed ? sampleAnswer(field, business) : '';
  const placeholder = started ? copy.reply : copy.ask;

  useEffect(() => () => request.current?.abort(), []);
  useEffect(() => {
    const history = log.current;
    if (history) history.scrollTop = history.scrollHeight;
  }, [messages, typing]);

  function restart() {
    request.current?.abort();
    request.current = null;
    setMessages([]);
    setLead({});
    setDraft('');
    setTyping(false);
    setFailed(false);
  }

  async function send(value: string) {
    const message = value.trim();
    if (!field || !message || request.current) return;
    const controller = new AbortController();
    request.current = controller;
    setFailed(false);
    setDraft('');
    setMessages(previous => [...previous, { author: 'buyer', text: message }]);
    setTyping(true);
    if (!started) track('demo_start');
    try {
      const reply = await assistant.reply({ message, business, lead, started }, controller.signal);
      if (controller.signal.aborted) return;
      setMessages(previous => [...previous, { author: 'assistant', text: reply.text }]);
      setLead(reply.lead);
      if (reply.complete) {
        track('demo_complete');
        if (input.current === document.activeElement) reset.current?.focus({ preventScroll: true });
      }
    } catch {
      if (!controller.signal.aborted) {
        setMessages(previous => previous.slice(0, -1));
        setFailed(true);
        setDraft(message);
      }
    } finally {
      if (request.current === controller) {
        setTyping(false);
        request.current = null;
      }
    }
  }

  return (
    <div className={styles.panel}>
      <div className={styles.chat}>
        <div className={styles.top}>
          <h3><Mark className={styles.mark} />{copy.title}</h3>
          <button type="button" className={styles.reset} ref={reset} onClick={restart}>
            <RotateCcw size={15} aria-hidden />{copy.restart}
          </button>
        </div>
        <div className={styles.history} ref={log} role="log" aria-label={copy.chat}
          aria-live="polite" aria-relevant="additions" tabIndex={0}>
          <p className={styles.assistant}>{business.welcome}</p>
          {messages.map(({author, text}, i) => (
            <p key={i} className={styles[author]}>
              <span className="sr-only">{copy[author]} </span>
              {text}
            </p>
          ))}
          {typing && (
            <div className={styles.typing}>
              <span className="sr-only">{copy.typing}</span>
              <i/><i/><i/>
            </div>
          )}
          {failed && <p className={styles.assistant}>{copy.failed}</p>}
          {sample && (
            <button type="button" className={styles.sample} onClick={() => {
              log.current?.focus({ preventScroll: true });
              void send(sample);
            }}>
              {copy.useSample} · {sample}
            </button>
          )}
        </div>
        {field ? (
          <>
            <div className={styles.suggestions} role="group" aria-label={copy.suggestion}>
              {business.suggestions.map(question => (
                <button type="button" key={question} aria-disabled={typing} onClick={() => void send(question)}>
                  {question}
                </button>
              ))}
            </div>
            <form className={styles.composer} onSubmit={event => {
              event.preventDefault();
              void send(draft);
            }}>
              <input ref={input} aria-label={placeholder} placeholder={placeholder}
                autoComplete="off" maxLength={300} value={draft}
                onChange={event => setDraft(event.currentTarget.value)} />
              <button type="submit" aria-disabled={typing || !draft.trim()} aria-label={copy.send}>
                <ArrowUp size={20} aria-hidden />
              </button>
            </form>
          </>
        ) : (
          <div className={styles.alert} role="status">
            <MailCheck size={24} strokeWidth={1.5} aria-hidden />
            <div><span>{copy.preview}</span><strong>{copy.alert}</strong></div>
          </div>
        )}
      </div>
      <div className={styles.sheet}>
        <div className={styles.top}>
          <h3><Table2 size={20} aria-hidden />{copy.sheet}</h3>
          <span>{copy.sample}</span>
        </div>
        <dl>
          {leadFields.map(key => (
            <div key={key}>
              <dt>{copy.labels[key]}</dt>
              <dd dir="auto">{lead[key] ?? copy.empty}</dd>
              {lead[key] && <Check size={16} aria-hidden />}
            </div>
          ))}
        </dl>
        {!field && (
          <a className="text-link" download="ambriun-sample-lead.csv"
            href={'data:text/csv;charset=utf-8,' + encodeURIComponent(exportLead(lead))}>
            {copy.download}
          </a>
        )}
      </div>
    </div>
  );
}
