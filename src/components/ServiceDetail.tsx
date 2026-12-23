import { ArrowDown, ArrowRight, Check, ChevronRight, Plus } from 'lucide-react';
import Link from 'next/link';
import {
  serviceUI as copy, WEBSITE_BUILD_TRACKS, WEBSITE_COMPARISON_ROWS, type ServiceOffering,
} from '@/content/studioServices';
import { BookLink } from './BookLink';
import { ServiceExplorer, ServiceNavigation } from './ServiceExplorer';
import { ServicePreview } from './ServicePreview';
import s from './Service.module.css';

function Heading({label, title, intro}: {label: string; title?: string; intro?: string}) {
  return <div className={s.heading}>
    <div><p className="eyebrow">{label}</p><h2>{title}</h2></div>
    {intro && <p>{intro}</p>}
  </div>;
}

function WebsiteTracks() {
  return <section className="section wrap" id="tracks">
    <Heading label={copy.tracks} title={copy.choice} />
    <div className={s.tracks}>
      {WEBSITE_BUILD_TRACKS.map(track =>
        <article key={track.id}>
          <small>{track.timeline} · {copy.from} {track.startingPrice}</small>
          <h3>{track.title}</h3>
          <p>{track.description}</p>
          <strong>{track.platforms.join(' · ')}</strong>
          <ul className={s.checks}>
            {track.bullets.map(point => <li key={point}><Check size={17} aria-hidden />{point}</li>)}
          </ul>
          <p><strong>{copy.bestFor}</strong> · {track.bestFor}</p>
        </article>)}
    </div>
    <small className={s.estimate}>{copy.estimates}</small>
    <a href="#compare" className="text-link">{copy.compare}<ArrowDown size={17} aria-hidden /></a>
  </section>;
}

function Comparison() {
  return <section className="section wrap" id="compare">
    <h2>{copy.comparison}</h2>
    <table className={s.comparison}>
      <thead><tr>{copy.columns.map(label => <th scope="col" key={label}>{label}</th>)}</tr></thead>
      <tbody>{WEBSITE_COMPARISON_ROWS.map(row =>
        <tr key={row.label}><th scope="row">{row.label}</th><td>{row.cms}</td><td>{row.custom}</td></tr>)}</tbody>
    </table>
    <small className={s.estimate}>{copy.estimates}</small>
  </section>;
}

export function ServiceDetail({ offering: service }: {offering: ServiceOffering}) {
  const web = service.previewType === 'web';
  const showcase = service.industryFits ?? service.whatWeBuild;
  const anchors: [string, string][] = [];
  if (web) anchors.push(['tracks', copy.tracks]);
  if (service.modules) anchors.push(['modules', copy.modules]);
  if (service.stackTabs) anchors.push(['stack', copy.stack]);
  if (web) anchors.push(['compare', copy.comparison]);
  if (showcase) anchors.push(['solutions', service.industryFits ? copy.industries : copy.applications]);
  if (service.techGrid) anchors.push(['technology', copy.tech]);
  anchors.push(['pricing', copy.pricing], ['process', copy.process], ['faq', copy.faq]);

  return <article className={s.detail}>
    <header className="wrap">
      <div className={s.breadcrumb}>
        <Link href="/">{copy.home}</Link><ChevronRight size={14} aria-hidden />
        <Link href="/services">{copy.services}</Link><ChevronRight size={14} aria-hidden />
        <span>{service.title}</span>
      </div>
      <div className={s.hero}>
        <div>
          <p className="eyebrow">{service.badge} · {service.title}</p>
          <h1>{service.heroHeadline}</h1>
          <p className={s.description}>{service.heroSubheading}</p>
          <div className={s.actions}>
            <BookLink />
            <a className="text-link" href={service.heroSecondaryHref}>{service.heroSecondaryCta}<ArrowDown aria-hidden size={17} /></a>
          </div>
          <div className={s.offer}>
            <strong>{copy.from} {service.startingPrice}</strong>
            <span>{service.timeline}</span>
          </div>
          <small className={s.estimate}>{service.heroPills.join(' · ')}</small>
          <small className={s.estimate}>{copy.estimates}</small>
        </div>
        <ServicePreview kind={service.previewType} />
      </div>
    </header>
    <ServiceNavigation anchors={anchors} />
    {web && <WebsiteTracks />}
    {service.modules && (
      <section className="section wrap" id="modules">
        <Heading label={copy.modules} title={service.modulesSectionHeading} intro={service.modulesSectionSubheading} />
        <ServiceExplorer items={service.modules} />
      </section>
    )}
    {service.stackTabs && (
      <section className={web ? s.soft : undefined} id="stack">
        <div className="section wrap">
          <Heading label={copy.stack} title={service.stackSectionHeading} intro={service.stackSectionSubheading} />
          <ServiceExplorer items={service.stackTabs} />
          {web && <small className={s.estimate}>{copy.estimates}</small>}
        </div>
      </section>
    )}
    {web && <Comparison />}
    {showcase && (
      <section className={s.soft} id="solutions">
        <div className="section wrap">
          <Heading label={service.industryFits ? copy.industries : copy.applications}
            title={service.industryFitHeading ?? service.whatWeBuildHeading} intro={service.whatWeBuildSubheading} />
          <div className={s.examples}>
            {showcase.map(example => <div key={example.title}>
              <h3>{example.title}</h3>
              <p>{example.detail}</p>
              <small>{example.tags.join(' · ')}</small>
            </div>)}
          </div>
          {service.previewType === 'chatbot' &&
            <Link className="text-link mt-8" href="/product#demo">{copy.demo}<ArrowRight size={18} aria-hidden /></Link>}
        </div>
      </section>
    )}
    {service.techGrid && (
      <section id="technology" className="section wrap">
        <Heading label={copy.tech} title={service.techGridHeading} />
        <dl className={s.stackList}>{service.techGrid.map(tech =>
          <div key={tech.name}><dt>{tech.name}<small>{tech.category}</small></dt><dd>{tech.detail}</dd></div>)}</dl>
      </section>
    )}
    <section id="pricing" className={s.pricing}>
      <div className={`section wrap ${s.split}`}>
        <div>
          <p className="eyebrow">{copy.pricing}</p>
          <h2>{service.pricingHeading}</h2>
          <p>{service.pricingSubtitle}</p>
          <small>{copy.estimates}</small>
          <BookLink />
        </div>
        <dl className={s.inclusions}>
          {service.baseInclusions.map(item => <div key={item.title}>
            <dt><Check size={16} aria-hidden />{item.title}</dt><dd>{item.detail}</dd>
          </div>)}
        </dl>
      </div>
    </section>
    <section id="process" className={`section wrap ${s.split}`}>
      <div><p className="eyebrow">{copy.process}</p><h2>{service.processHeading}</h2></div>
      <ol className={s.steps}>
        {service.process.map(item => <li key={item.step}>
          <span aria-hidden>{item.step}</span>
          <div><h3>{item.title}</h3><p>{item.detail}</p></div>
        </li>)}
      </ol>
    </section>
    <section id="faq" className={s.soft}>
      <div className={`section wrap ${s.split}`}>
        <h2>{service.faqHeading}</h2>
        <div className={s.faq}>
          {service.faqs.map(faq => <details key={faq.question}>
            <summary>{faq.question}<Plus size={18} aria-hidden /></summary>
            <p>{faq.answer}</p>
          </details>)}
        </div>
      </div>
    </section>
    <div className={`wrap section ${s.end}`}>
      <div><h2>{service.finalCtaHeading}</h2><p>{copy.enquiryText}</p></div>
      <BookLink />
    </div>
  </article>;
}
