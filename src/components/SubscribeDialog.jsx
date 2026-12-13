import { useEffect, useRef, useState } from 'react';
import { CONTACT_EMAIL } from '../config';

export default function SubscribeDialog({ plan, onClose }) {
  const dialogRef = useRef(null);
  const [status, setStatus] = useState('');

  useEffect(() => {
    if (!plan) return undefined;

    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    setStatus('');
    if (!dialog.open) dialog.showModal();
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [plan]);

  if (!plan) return null;

  function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = `FlowSetup ${plan.name} plan request`;
    const body = [
      'Hello FlowSetup,',
      '',
      `I would like to subscribe to the ${plan.name} setup plan (${plan.price}, one time).`,
      '',
      `Name: ${form.get('name')}`,
      `Email: ${form.get('email')}`,
      `FlutterFlow project: ${form.get('project') || 'Not provided'}`,
      '',
      'Project details:',
      form.get('details') || 'Not provided',
      '',
      'Please contact me about access, requirements, and payment.',
    ].join('\n');

    setStatus('Your email app should open now. Send the prepared message to finish your request.');
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <dialog
      className="subscribe-dialog"
      ref={dialogRef}
      aria-labelledby="dialog-title"
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        dialogRef.current?.close();
      }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="dialog-header">
        <div><span className="dialog-kicker">Your selected setup</span><h2 id="dialog-title">Request {plan.name}</h2></div>
        <button className="dialog-close" type="button" aria-label="Close subscription form" onClick={() => dialogRef.current?.close()}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        </button>
      </div>

      <div className="selected-plan-summary">
        <div><strong>{plan.name}</strong><span>{plan.shortDescription}</span></div>
        <span className="selected-plan-price">{plan.price}</span>
      </div>

      <form onSubmit={handleSubmit}>
        <input type="hidden" name="plan" value={plan.id} />
        <div className="form-row">
          <div className="form-field">
            <label htmlFor="subscriber-name">Your name</label>
            <input id="subscriber-name" name="name" type="text" autoComplete="name" placeholder="Ada Lovelace" autoFocus required />
          </div>
          <div className="form-field">
            <label htmlFor="subscriber-email">Email address</label>
            <input id="subscriber-email" name="email" type="email" autoComplete="email" placeholder="ada@example.com" required />
          </div>
        </div>
        <div className="form-field">
          <label htmlFor="project-link">FlutterFlow project link <span>Optional</span></label>
          <input id="project-link" name="project" type="url" inputMode="url" placeholder="https://app.flutterflow.io/..." />
        </div>
        <div className="form-field">
          <label htmlFor="project-details">What do you want to build? <span>Optional</span></label>
          <textarea id="project-details" name="details" rows="3" placeholder="A short description of your app and the AI feature you have in mind." />
        </div>
        <p className="form-note" id="form-note">This static site does not collect or store your details. Submitting opens your email app with everything filled in.</p>
        <button className="button button-primary button-large submit-request" type="submit">Open subscription email</button>
        <p className="form-status" role="status" aria-live="polite">{status}</p>
      </form>
    </dialog>
  );
}
