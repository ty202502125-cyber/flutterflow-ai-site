import { Link } from 'react-router-dom';
import { CheckIcon, SiteFooter, SiteHeader } from '../components/SiteChrome';
import WorkflowPreview from '../components/WorkflowPreview';

export default function HomePage() {
  return (
    <div className="page home-page">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader page="home" />

      <main id="main-content">
        <section className="home-hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 id="hero-title">you want the ai<br />to work with your<br />flutter flow<span className="hero-question">?</span></h1>
            <p className="hero-intro">We connect the tools, configure the models, and get your environment ready—so you can get back to building your app.</p>
            <div className="hero-actions">
              <Link className="button button-primary button-large" to="/plans">Yes, set it up</Link>
              <Link className="text-link" to="/plans#plans">See what’s included <span aria-hidden="true">↓</span></Link>
            </div>
            <p className="hero-footnote"><CheckIcon /> Three one-time setup packages. No recurring fee from us.</p>
          </div>
          <WorkflowPreview />
        </section>

        <section className="benefit-strip" aria-label="What the setup includes">
          <div className="benefit-item">
            <span className="benefit-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M4 7h10M18 7h2M4 17h2M10 17h10M14 4v6M6 14v6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            </span>
            <div><h2>Environment ready</h2><p>The essential tools, connected for you.</p></div>
          </div>
          <div className="benefit-item">
            <span className="benefit-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><circle cx="6" cy="6" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="18" cy="6" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="18" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="m7.5 8 3.2 7.6M16.5 8l-3.2 7.6M8.5 6h7" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
            </span>
            <div><h2>Models that fit</h2><p>Limited, free, or expanded AI options.</p></div>
          </div>
          <div className="benefit-item">
            <span className="benefit-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M5 5h14v11H9l-4 4V5Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><path d="M9 10.5h6M12 7.5v6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            </span>
            <div><h2>A clear way forward</h2><p>Choose Pro for 24-hour error guidance.</p></div>
          </div>
        </section>
      </main>

      <SiteFooter page="home" />
    </div>
  );
}
