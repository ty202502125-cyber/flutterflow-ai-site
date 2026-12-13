import { useState } from 'react';
import { Link } from 'react-router-dom';
import SubscribeDialog from '../components/SubscribeDialog';
import { CheckIcon, SiteFooter, SiteHeader } from '../components/SiteChrome';
import { CONTACT_EMAIL } from '../config';
import { plans } from '../data/plans';

function PriceCard({ plan, onSelect }) {
  const cardClass = plan.pro ? 'pro-card' : plan.featured ? 'featured-card' : '';

  return (
    <article className={`price-card ${cardClass}`.trim()}>
      <div className="plan-topline"><span className="plan-label">{plan.name}</span><span className="plan-tag">{plan.tag}</span></div>
      <h3>{plan.title}</h3>
      <p className="plan-description">{plan.description}</p>
      <div className="plan-price"><strong>{plan.price}</strong><span className="price-unit">USD<br />one time</span></div>
      <button className={`button ${plan.buttonClass} plan-button`} type="button" onClick={() => onSelect(plan)}>Choose {plan.name}</button>
      <ul className="feature-list">
        {plan.features.map((feature) => <li key={feature}><CheckIcon className="check-icon" /> {feature}</li>)}
        {plan.support && (
          <li className="pro-highlight">
            <CheckIcon className="check-icon" />
            <span><strong>{plan.support}</strong><small>Hands-on help with setup errors after handover.</small></span>
          </li>
        )}
      </ul>
      <p className="best-for"><strong>Best for:</strong> {plan.bestFor}</p>
    </article>
  );
}

export default function PricingPage() {
  const [selectedPlan, setSelectedPlan] = useState(null);

  return (
    <div className="page pricing-page">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader page="pricing" />

      <main id="main-content">
        <section className="pricing-hero" aria-labelledby="pricing-title">
          <div>
            <Link className="back-link" to="/"><span aria-hidden="true">←</span> Back to the big question</Link>
            <h1 id="pricing-title">Start building.<br />Skip the setup spiral.</h1>
            <p>Every package gets your AI and FlutterFlow environment ready. Pick how much model access and hands-on help you want.</p>
          </div>
          <aside className="pricing-aside" aria-label="Pricing information">
            <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3v26M3 16h26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><circle cx="16" cy="16" r="10" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
            <h2>One project.<br />One-time payment.</h2>
            <p>No recurring FlowSetup fee. Third-party AI usage costs are separate.</p>
          </aside>
        </section>

        <section className="plans-section" id="plans" aria-labelledby="plans-title">
          <div className="section-heading compact-heading">
            <h2 id="plans-title">Choose your setup</h2>
            <p>Clear scope. Clear price. No mystery add-ons.</p>
          </div>

          <div className="pricing-grid">
            {plans.map((plan) => <PriceCard key={plan.id} plan={plan} onSelect={setSelectedPlan} />)}
          </div>
          <p className="plans-footnote">Not sure which one fits? <a href="#comparison">Compare every feature</a> or <a href={`mailto:${CONTACT_EMAIL}`}>ask a question</a>.</p>
        </section>

        <section className="comparison-section" id="comparison" aria-labelledby="comparison-title">
          <div className="section-heading">
            <h2 id="comparison-title">Side by side, no fine print.</h2>
            <p>Choose the smallest package that covers what you need today.</p>
          </div>
          <div className="table-scroll" tabIndex="0" role="region" aria-label="Plan comparison table; scroll horizontally on small screens">
            <table>
              <caption className="sr-only">Comparison of Base, Free Models, and Pro setup packages</caption>
              <thead>
                <tr><th scope="col">What you get</th><th scope="col">Base <span>₱300</span></th><th scope="col">Free Models <span>₱500</span></th><th scope="col">Pro <span>₱5,000</span></th></tr>
              </thead>
              <tbody>
                <tr><th scope="row">Environment setup</th><td><span className="table-check">✓<span className="sr-only"> Included</span></span></td><td><span className="table-check">✓<span className="sr-only"> Included</span></span></td><td><span className="table-check">✓<span className="sr-only"> Included</span></span></td></tr>
                <tr><th scope="row">Limited AI model</th><td>One model</td><td><span className="table-check">✓<span className="sr-only"> Included</span></span></td><td><span className="table-check">✓<span className="sr-only"> Included</span></span></td></tr>
                <tr><th scope="row">Free AI models</th><td><span aria-label="Not included">—</span></td><td><span className="table-check">✓<span className="sr-only"> Included</span></span></td><td><span className="table-check">✓<span className="sr-only"> Included</span></span></td></tr>
                <tr><th scope="row">More AI models and providers</th><td><span aria-label="Not included">—</span></td><td><span aria-label="Not included">—</span></td><td><span className="table-check">✓<span className="sr-only"> Included</span></span></td></tr>
                <tr><th scope="row">Model configuration</th><td>Basic</td><td>Free models</td><td>Advanced</td></tr>
                <tr><th scope="row">Usage walkthrough</th><td><span aria-label="Not included">—</span></td><td><span className="table-check">✓<span className="sr-only"> Included</span></span></td><td><span className="table-check">✓<span className="sr-only"> Included</span></span></td></tr>
                <tr><th scope="row">24-hour guided error support</th><td><span aria-label="Not included">—</span></td><td><span aria-label="Not included">—</span></td><td><span className="table-check">✓<span className="sr-only"> Included</span></span></td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="process-section" id="how-it-works" aria-labelledby="process-title">
          <div className="process-inner">
            <div className="process-intro">
              <h2 id="process-title">From “how do I connect this?” to “it works.”</h2>
              <p>You bring the idea. We handle the technical starting line.</p>
              <a className="button button-cyan" href="#plans">Pick your package</a>
            </div>
            <ol className="process-list">
              <li><span className="step-number">01</span><div><h3>Choose your setup</h3><p>Select a package and send your project details with the pre-filled subscription email.</p></div></li>
              <li><span className="step-number">02</span><div><h3>We connect the pieces</h3><p>Your environment and the models in your plan are configured and checked.</p></div></li>
              <li><span className="step-number">03</span><div><h3>You get back to FlutterFlow</h3><p>We hand over the working setup. Pro also includes 24 hours of guided help for setup errors.</p></div></li>
            </ol>
          </div>
        </section>

        <section className="faq-section" id="faq" aria-labelledby="faq-title">
          <div className="faq-heading"><h2 id="faq-title">Before you ask.</h2><p>Straight answers about the setup, costs, and support.</p></div>
          <div className="faq-list">
            <details>
              <summary>Is this a monthly subscription?<span className="faq-toggle" aria-hidden="true" /></summary>
              <p>No. Each package is a one-time setup service. AI providers may charge separate usage fees depending on the models you choose.</p>
            </details>
            <details>
              <summary>Are AI model or API fees included?<span className="faq-toggle" aria-hidden="true" /></summary>
              <p>No. Third-party model and API charges are separate. The Free Models package focuses on options that can be explored without paid model fees.</p>
            </details>
            <details>
              <summary>Which AI models will you set up?<span className="faq-toggle" aria-hidden="true" /></summary>
              <p>We choose models that fit your project, budget, and provider access. Base includes one limited model, Free Models covers free options, and Pro expands the available models and providers.</p>
            </details>
            <details>
              <summary>What does the 24-hour Pro guidance cover?<span className="faq-toggle" aria-hidden="true" /></summary>
              <p>Pro includes 24 hours of guided help for setup errors after handover. It covers the configured environment and models, not ongoing feature development.</p>
            </details>
            <details>
              <summary>What happens when I choose a plan?<span className="faq-toggle" aria-hidden="true" /></summary>
              <p>A short form prepares an email with your selected plan and project details. Send that email to discuss access, requirements, and payment before any work begins.</p>
            </details>
          </div>
        </section>

        <section className="closing-section" aria-labelledby="closing-title">
          <div><span className="closing-spark" aria-hidden="true">✳</span><h2 id="closing-title">Your idea is ready.<br />Let’s make the tools ready too.</h2></div>
          <a className="button button-primary button-large" href="#plans">Yes, choose my setup</a>
        </section>
      </main>

      <SiteFooter page="pricing" />
      <SubscribeDialog plan={selectedPlan} onClose={() => setSelectedPlan(null)} />
    </div>
  );
}
