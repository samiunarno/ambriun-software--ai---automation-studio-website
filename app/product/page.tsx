import { staticMeta } from '@/lib/meta';
import Link from 'next/link';
import { ArrowDown, ArrowRight, Inbox, MessagesSquare, Moon, Plus, SearchX, Sparkle } from 'lucide-react';
import { home } from '@/content/home';
import { site } from '@/config/site';
import { publishedProof } from '@/content/proof';
import { World } from '@/components/World';
import { HowItWorks } from '@/components/HowItWorks';
import { BookLink } from '@/components/BookLink';
import { LiveDemo } from '@/components/LiveDemo';
import { ContactForm } from '@/components/ContactForm';
import s from '@/components/Home.module.css';

const issueIcons = [Moon, MessagesSquare, SearchX];
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: home.faq.map(([name, text]) => ({
    '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text },
  })),
};

export const metadata = staticMeta('/product');

export default function ProductPage() {
  return (
    <>
      <section id="product" className={s.hero} aria-labelledby="tagline">
        <div className={`wrap ${s.heroBody}`}>
          <div className={s.heroCopy}>
            <p className={s.product}><Sparkle size={16} aria-hidden />{home.product}</p>
            <h1 id="tagline">{site.tagline}</h1>
            <p className={s.subhead}>{home.subhead}</p>
            <div className={s.actions}>
              <BookLink href="#book" />
              <a href="#demo" className={s.jump}>{home.see}<ArrowDown size={17} aria-hidden /></a>
            </div>
            <p className={s.microcopy}><span>{home.pilot}</span> <span>{home.confirm}</span></p>
          </div>
          <World />
        </div>
      </section>
      <section className="section wrap" aria-labelledby="problem">
        <div className={s.statement}>
          <h2 id="problem">{home.problem.title}</h2>
          <p className="muted">{home.problem.text}</p>
        </div>
        <ul className={s.issues}>
          {home.problem.list.map((text, i) => {
            const Icon = issueIcons[i];
            return <li key={text}><Icon size={22} strokeWidth={1.6} aria-hidden />{text}</li>;
          })}
        </ul>
      </section>
      <section className={`section ${s.soft}`} id="demo" aria-labelledby="demo-heading">
        <div className="wrap">
          <h2 className={s.title} id="demo-heading">{home.demo}</h2>
          <LiveDemo />
        </div>
      </section>
      <HowItWorks />
      <section className={`section ${s.soft}`} aria-labelledby="results">
        <div className={`wrap ${s.split}`}>
          <h2 id="results">{home.results}</h2>
          <div>
            {publishedProof.length ? publishedProof.map(item => (
              <figure className={s.proof} key={item.id}>
                <p>{item.text}</p>
                {item.attribution && <figcaption className="muted">{item.attribution}</figcaption>}
              </figure>
            )) : (
              // PLACEHOLDER: Only explicitly verified records may replace the empty state.
              <p className={s.empty}><Inbox size={28} strokeWidth={1.4} aria-hidden />{home.empty}</p>
            )}
          </div>
        </div>
      </section>
      <section className="section wrap" aria-labelledby="plans">
        <h2 id="plans">{home.pricing.title}</h2>
        <p className={s.priceNote}>{home.pricing.confirm}</p>
        <div className={s.plans}>
          {home.pricing.plans.map(([title, price, term]) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{price}</p>
              <small className="muted">{term}</small>
            </div>
          ))}
        </div>
        <Link className="text-link" href="/pricing">{home.pricing.see}<ArrowRight size={18} aria-hidden /></Link>
      </section>
      <section className={`section ${s.faq}`} aria-labelledby="faq">
        <div className={`wrap ${s.split}`}>
          <h2 id="faq">{home.faqTitle}</h2>
          <div>
            {home.faq.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}<Plus size={20} aria-hidden /></summary>
                <p className="muted">{answer}</p>
              </details>
            ))}
          </div>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(faqSchema).replace(/</g, '\\u003c')}} />
      </section>
      <section id="book" className={`section ${s.soft}`} aria-labelledby="booking">
        <div className={`wrap ${s.split}`}>
          <h2 id="booking">{home.book}</h2>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
