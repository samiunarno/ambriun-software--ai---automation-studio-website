import { staticMeta } from '@/lib/meta';
import { ArrowDown, Check } from 'lucide-react';
import { InnerIntro, InnerLink } from '@/components/Inner';
import { BookLink } from '@/components/BookLink';
import { Calculator } from '@/components/Calculator';
import s from '@/components/Calculator.module.css';
import { pricing } from '@/content/pricing';

function Features({ features }: { features: readonly string[] }) {
  return (
    <ul className={s.features}>
      {features.map(item => (
        <li key={item}><Check size={17} aria-hidden="true" />{item}</li>
      ))}
    </ul>
  );
}

export const metadata = staticMeta('/pricing');

export default function PricingPage() {
  const { pilot } = pricing;
  return (
    <>
      <div className="wrap section">
        <InnerIntro eyebrow={pricing.eyebrow} title={pricing.title} intro={pricing.intro}>
          <a className="text-link" href="#calculator">
            {pricing.jump}<ArrowDown size={18} aria-hidden="true" />
          </a>
        </InnerIntro>
        <section className={s.pilot}>
          <div>
            <p className="eyebrow">{pilot.period}</p>
            <h2>{pilot.title}</h2>
            <p className={s.price}>{pilot.price} <span>{pilot.unit}</span></p>
            <small>{pricing.provisional}</small>
          </div>
          <Features features={pilot.features} />
          <div className={s.payment}>
            <p>{pilot.payment}</p>
            <BookLink href="/contact#book" />
          </div>
        </section>
        <section className={s.monthly}>
          <h2>{pricing.monthly}</h2>
          <div className={s.plans}>
            {pricing.plans.map(plan => (
              <div key={plan.name} className={s.plan}>
                <h3>{plan.name}</h3>
                <p className={s.price}>{plan.price}<span>{pricing.monthlyUnit}</span></p>
                <small>{pricing.provisional}</small>
                <Features features={plan.features} />
              </div>
            ))}
          </div>
          <div className={s.extra}>
            <p>{pricing.projects}</p>
            <InnerLink href="/services">{pricing.services}</InnerLink>
          </div>
        </section>
      </div>
      <Calculator />
    </>
  );
}
