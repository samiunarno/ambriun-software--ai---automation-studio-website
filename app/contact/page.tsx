import { MessagingLink } from '@/components/BookLink';
import { common } from '@/content/meta';
import { staticMeta } from '@/lib/meta';
import { ContactForm } from '@/components/ContactForm';
import s from '@/components/Inner.module.css';
import { contact } from '@/content/contact';

export const metadata = staticMeta('/contact');

export default function ContactPage() {
  return (
    <div className={`wrap section ${s.contact}`} id="book">
      <div className={s.pitch}>
        <p className="eyebrow">{contact.eyebrow}</p>
        <h1>{contact.title}</h1>
        <p>{contact.intro}</p>
        <MessagingLink label={common.whatsapp} />
      </div>
      <div className={s.contactForm}>
        <h2 className="sr-only">{contact.form}</h2>
        <ContactForm />
      </div>
      <section className={s.next}>
        <h2>{contact.next}</h2>
        <ol className={s.steps}>
          {contact.steps.map((step, index) => (
            <li key={step}>
              <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <p>{step}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
