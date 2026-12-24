import Link from 'next/link';
import type { ReactNode } from 'react';
import {
  ArrowRight, ArrowUpRight, Blocks, Bot, Boxes, Braces, Check, Cloud, CodeXml,
  Globe, Laptop, MessageCircle, Plus, Smartphone, UsersRound, Zap, ShoppingBag,
  ContactRound, Languages,
} from 'lucide-react';
import { SERVICES } from '@/content/studioServices';
import { published } from '@/content/insights';
import { work } from '@/content/work';
import { publishedCases, publishedProof } from '@/content/proof';
import { studio as copy, WHY_CARDS, PROCESS_STEPS, ENGAGEMENT_MODELS, HOMEPAGE_FAQS } from '@/content/studio';
import { preview, ERP_FLOW } from '@/content/studioDemos';
import dynamic from 'next/dynamic';
import { ErpFlow } from './ErpFlow';
import { BookLink } from './BookLink';
import { Assistant, Industries, Overview, Inventory, Payroll } from './StudioDemos';
import s from './Studio.module.css';

const CaseGallery = dynamic(() => import('./CaseGallery').then(module => module.CaseGallery));

type HeadingCopy = { label: string; title: string; intro?: string };

function Heading({ label, title, intro }: HeadingCopy) {
  return (
    <div className={s.heading}>
      <p className={s.kicker}>{label}</p>
      <h2>{title}</h2>
      {intro && <p>{intro}</p>}
    </div>
  );
}

function More({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="text-link">{children}<ArrowRight size={18} aria-hidden /></Link>;
}

const icons = {
  'website-development': Globe, 'custom-web-applications': CodeXml, 'mobile-app-development': Smartphone,
  'ai-agents': Bot, 'hrm-software': UsersRound, 'erp-software': Boxes, 'ai-chatbots': MessageCircle,
};

function Services() {
  return (
    <section id="services" className="wrap section">
      <div className={s.intro}>
        <Heading {...copy.services} />
        <More href="/services">{copy.all}</More>
      </div>
      <div className={s.features}>
        {SERVICES.filter(item => ['erp-software','ai-chatbots'].includes(item.slug)).map(item => {
          const erp = item.slug === 'erp-software';
          return (
            <Link data-service href={'/services/' + item.slug} key={item.slug} className={erp ? s.darkFeature : s.lightFeature}>
              <div className={s.line}>
                <small>{erp ? copy.services.erp : copy.services.chat}</small>
                <ArrowUpRight size={22} aria-hidden />
              </div>
              <h3>{item.title}</h3>
              <p>{item.bentoDescription}</p>
              <strong>{copy.from} {item.startingPrice}</strong>
              <div className={s.mini}>
                <small>{copy.sample}</small>
                {erp ? <ol className={s.flow}>
                  {ERP_FLOW.map(({title,tag}) =>
                    <li key={tag}><Check size={14} aria-hidden /><span>{title}</span><small>{tag}</small></li>)}
                </ol> : <div className={s.thread}>
                  {preview.featuredChat.map((message,i) =>
                    <p lang={i === 2 ? 'bn' : 'en'} key={message}>{message}</p>)}
                </div>}
              </div>
            </Link>
          );
        })}
      </div>
      <div className={s.serviceList}>
        {SERVICES.filter(item => !['erp-software','ai-chatbots'].includes(item.slug)).map(item => {
          const Icon = icons[item.slug as keyof typeof icons] ?? Blocks;
          return (
            <Link data-service href={'/services/' + item.slug} key={item.slug}>
              <Icon strokeWidth={1.5} size={25} aria-hidden />
              <h3>{item.title}</h3>
              <p>{item.bentoDescription}</p>
              <small>{copy.from} {item.startingPrice}</small>
              <ArrowUpRight size={20} aria-hidden />
            </Link>
          );
        })}
      </div>
      <small className={s.note}>{copy.pricing}</small>
    </section>
  );
}

function Product({ product, children }: { product: typeof copy.erp | typeof copy.hrm; children: ReactNode }) {
  const hrm = product === copy.hrm;
  return (
    <section id={hrm ? 'hrm' : 'erp'} className="wrap section">
      {!hrm && <div data-erp>
        <Heading {...product} />
        <ErpFlow />
      </div>}
      <div className={`${s.split} ${hrm ? s.reverse : ''}`}>
        <div>
          {hrm && <Heading {...product} />}
          <ul className={s.checks}>
            {product.features.map(text => <li key={text}><Check size={17} aria-hidden />{text}</li>)}
          </ul>
          <More href={product.href}>{product.action}</More>
        </div>
        {children}
      </div>
    </section>
  );
}

const logos = publishedProof.filter(item => item.kind === 'clientLogo');
const statistics = publishedProof.filter(item => item.kind === 'statistic');
const quotes = publishedProof.filter(item => item.kind === 'testimonial');
const benefitIcons = [Zap, ShoppingBag, ContactRound, Languages];
const toolIcons = [Laptop, Braces, Cloud];

function Expertise() {
  return (
    <>
      <section className={`section ${s.soft}`} id="why">
        <div className="wrap">
          <Heading {...copy.why} />
          {statistics.map(item => <p data-count key={item.id}>{item.text}</p>)}
          <ol className={s.reasons}>
            {WHY_CARDS.map(({num,title,detail}) => (
              <li key={num} data-enter={Number(num)-1}>
                <small aria-hidden>{num}</small>
                <h3>{title}</h3>
                <p>{detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className={`wrap section ${s.aside}`} id="process">
        <Heading {...copy.process} />
        <ol className={s.process}>
          {PROCESS_STEPS.map(({step,title,detail}) => (
            <li key={step} data-enter>
              <span aria-hidden>{step}</span>
              {step !== PROCESS_STEPS.at(-1)?.step && <i aria-hidden />}
              <div><h3>{title}</h3><p>{detail}</p></div>
            </li>
          ))}
        </ol>
      </section>
      <section className={`section ${s.night}`} id="work">
        <div className={`wrap ${s.aside}`}>
          <Heading {...copy.work} />
          <div>
            {publishedCases.length > 0 ? <CaseGallery cases={publishedCases} /> :
              <><h3>{work.empty}</h3><p>{work.detail}</p></>}
            <More href="/work">{copy.work.action}</More>
          </div>
        </div>
      </section>
      <section className="section wrap" id="technology">
        <Heading {...copy.tech} />
        <div className={s.tools} data-tools>
          {copy.tools.map(([group,...terms], index) => {
            const Icon = toolIcons[index];
            return (
              <div key={group}>
                <h3><Icon size={21} strokeWidth={1.6} aria-hidden />{group}</h3>
                <ul>{terms.map(term => <li key={term}>{term}</li>)}</ul>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: HOMEPAGE_FAQS.map(({question,answer}) => ({
    '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
};

export function StudioSections() {
  return (
    <div className={s.body}>
      {logos.length > 0 && <div className="wrap" data-logos>
        {logos.map(item => <span key={item.id}>{item.text}</span>)}
      </div>}
      <Services />
      <section className={`section ${s.soft}`} id="ai">
        <div className={`wrap ${s.split}`}>
          <div>
            <Heading {...copy.ai} />
            <ul className={s.benefits}>
              {copy.ai.features.map(({title,detail},i) => {
                const Icon = benefitIcons[i];
                return <li key={title}><Icon size={18} aria-hidden /><span><strong>{title}</strong>{detail}</span></li>;
              })}
            </ul>
            <More href="/product#demo">{copy.ai.action}</More>
          </div>
          <Assistant />
        </div>
      </section>
      <section className="wrap section" id="industries">
        <Heading {...copy.industries} />
        <Industries />
      </section>
      <section className={`section ${s.night}`} id="preview">
        <div className="wrap">
          <Heading {...copy.preview} />
          <Overview />
        </div>
      </section>
      <Product product={copy.erp}><Inventory /></Product>
      <Product product={copy.hrm}><Payroll /></Product>
      <Expertise />
      {quotes.length > 0 && <div className="wrap section">
        {quotes.map(item => <figure data-enter key={item.id}><blockquote>{item.text}</blockquote>
          {item.attribution && <figcaption>{item.attribution}</figcaption>}</figure>)}
      </div>}
      <section className={`section ${s.soft}`} id="engagement">
        <div className="wrap">
          <Heading {...copy.engagement} />
          <div className={s.plans}>
            {ENGAGEMENT_MODELS.map(plan => (
              <article key={plan.id} data-enter>
                <h3>{plan.name}</h3>
                <p>{plan.subtitle}</p>
                <strong>{plan.headlinePrice}</strong>
                <small>{plan.subPrice}</small>
                <ul className={s.checks}>
                  {plan.bullets.map(item => <li key={item}><Check size={16} aria-hidden />{item}</li>)}
                </ul>
                <BookLink href={'/contact?need=' + encodeURIComponent(plan.name) + '#book'} />
              </article>
            ))}
          </div>
        </div>
      </section>
      {published.length > 0 && <section className="section wrap" id="insights">
        <div className={s.intro}>
          <Heading {...copy.insights} />
          <More href="/insights">{copy.insights.action}</More>
        </div>
        <div className={s.reading}>
          {published.slice(0,4).map(post => (
            <Link href={'/insights/' + post.slug} key={post.slug}>
              <small>{post.category} · {post.readTime}</small>
              <h3>{post.title}</h3>
              <span>{post.publishedAt}</span>
              <ArrowUpRight aria-hidden />
            </Link>
          ))}
        </div>
      </section>}
      <section className={`section wrap ${s.aside} ${s.faq}`} id="faq">
        <div>
          <Heading {...copy.faq} />
          <More href="/contact">{copy.faq.action}</More>
        </div>
        <div>
          {HOMEPAGE_FAQS.map(({question, answer}) =>
            <details key={question}>
              <summary>{question}<Plus size={20} aria-hidden /></summary>
              <p>{answer}</p>
            </details>)}
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(faqSchema).replace(/</g, '\\u003c')}} />
      </section>
      <section className={`section ${s.soft}`} id="book">
        <div className={`wrap ${s.intro} ${s.closing}`}>
          <div><h2>{copy.cta.title}</h2><p>{copy.cta.subtitle}</p></div>
          <BookLink />
        </div>
      </section>
    </div>
  );
}
