import { Link } from 'react-router-dom';
import { CONTACT_EMAIL } from '../config';

export function Brand({ className = '' }) {
  return (
    <Link className={`brand ${className}`.trim()} to="/" aria-label="FlowSetup home">
      <svg className="brand-mark" viewBox="0 0 40 40" aria-hidden="true">
        <rect x="1" y="1" width="38" height="38" rx="11" fill="currentColor" />
        <circle cx="12" cy="13" r="3.25" fill="#74e4ed" />
        <circle cx="28" cy="13" r="3.25" fill="#fff" />
        <circle cx="20" cy="28" r="3.25" fill="#fff" />
        <path d="M14.5 15.5 18.5 25M25.5 15.5 21.5 25M15 13h10" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span>flowsetup</span>
    </Link>
  );
}

export function SiteHeader({ page = 'home' }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Brand />
        <nav className="main-nav" aria-label="Main navigation">
          <Link className="nav-secondary" to="/plans#how-it-works">How it works</Link>
          <Link className="nav-secondary" to="/plans#faq">Questions</Link>
          <Link className="nav-cta" to={page === 'home' ? '/plans' : '/plans#plans'}>
            {page === 'home' ? 'View setup plans' : 'Choose a plan'}
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter({ page = 'home' }) {
  if (page === 'home') {
    return (
      <footer className="site-footer home-footer">
        <p>Built for people who would rather build.</p>
        <Link to="/plans">Find your setup</Link>
      </footer>
    );
  }

  return (
    <footer className="site-footer pricing-footer">
      <Brand className="footer-brand" />
      <p>AI + FlutterFlow, without the setup spiral.</p>
      <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
    </footer>
  );
}

export function CheckIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 20 20" aria-hidden="true">
      <path d="m4 10 4 4 8-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
