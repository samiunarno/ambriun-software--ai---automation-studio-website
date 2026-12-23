import Link from 'next/link';
import { ArrowRight, Mail, MapPin, Phone, Plus } from 'lucide-react';
import { MessagingLink } from '@/components/BookLink';
import { common } from '@/content/meta';
import { staticMeta } from '@/lib/meta';
import { site } from '@/config/site';
import { ContactForm } from '@/components/ContactForm';
import { CompanyBrief } from '@/components/CompanyBrief';
import s from '@/components/Company.module.css';
import { contact } from '@/content/contact';

export const metadata = staticMeta('/contact');

function ContactDetails() {
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(site.email);
  const phone = /^\+?[\d(). -]{7,}$/.test(site.phone);
  const address = site.address && !site.address.startsWith('[');
  return (
    <address className={s.address} aria-label={contact.details}>
      <MessagingLink label={common.whatsapp} />
      {email && <a className="text-link" href={'mailto:' + site.email}><Mail size={18} aria-hidden />{contact.email} · {site.email}</a>}
      {phone && <a className="text-link" href={'tel:' + site.phone.replace(/[^\d+]/g, '')}><Phone size={18} aria-hidden />{contact.phone} · {site.phone}</a>}
      {address && <p><MapPin size={18} aria-hidden />{contact.address} · {site.address}</p>}
    </address>
  );
}

export default function ContactPage() {
  return (
    <>
      <div className={`wrap section ${s.contact}`} id="book">
        <header>
          <p className={`eyebrow ${s.label}`}>{contact.eyebrow}</p>
          <h1>{contact.title}</h1>
          <p className="muted">{contact.intro}</p>
          <ContactDetails />
        </header>
        <section className={s.form}>
          <h2 className="sr-only">{contact.form}</h2>
          <CompanyBrief />
          <ContactForm />
        </section>
        <section className={s.next}>
          <h2>{contact.next}</h2>
          <ol className={s.rows}>
            {contact.steps.map(([label, body], index) => (
              <li key={label}>
                <small aria-hidden>{String(index + 1).padStart(2, '0')}</small>
                <div><h3>{label}</h3><p className="muted">{body}</p></div>
              </li>
            ))}
          </ol>
        </section>
      </div>
      <section className={s.soft}>
        <div className={`wrap section ${s.split}`}>
          <div>
            <h2>{contact.before}</h2>
            <p className={s.prompt}>{contact.final}</p>
            <Link className="text-link" href="/product#demo">{contact.demo}<ArrowRight aria-hidden size={18} /></Link>
          </div>
          <div className={s.questions}>
            {contact.questions.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}<Plus size={20} className={s.plus} aria-hidden /></summary>
                <p className="muted">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
