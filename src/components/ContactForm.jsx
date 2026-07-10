import { useState } from 'react';

const initial = {
  fullName: '',
  email: '',
  topic: 'general',
  message: '',
};

export default function ContactForm() {
  const [fields, setFields] = useState(initial);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [confirmation, setConfirmation] = useState(null);

  function update(key, value) {
    setFields((prev) => ({ ...prev, [key]: value }));
    setSubmitted(false);
    setConfirmation(null);
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!fields.fullName.trim() || !fields.email.trim() || !fields.message.trim()) {
      setError('Name, email, and message are required.');
      setSubmitted(false);
      return;
    }

    if (!fields.email.includes('@')) {
      setError('Please enter a valid email address.');
      setSubmitted(false);
      return;
    }

    setConfirmation({
      fullName: fields.fullName.trim(),
      email: fields.email.trim(),
      topic: fields.topic,
      message: fields.message.trim(),
    });
    setSubmitted(true);
    setFields(initial);
  }

  return (
    <section className="panel" data-testid="form-panel">
      <h2>Contact form</h2>
      <form data-testid="contact-form" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="fullName">Full name</label>
          <input
            id="fullName"
            type="text"
            data-testid="form-fullname"
            value={fields.fullName}
            onChange={(e) => update('fullName', e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            data-testid="form-email"
            value={fields.email}
            onChange={(e) => update('email', e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="topic">Topic</label>
          <select
            id="topic"
            data-testid="form-topic"
            value={fields.topic}
            onChange={(e) => update('topic', e.target.value)}
          >
            <option value="general">General</option>
            <option value="support">Support</option>
            <option value="feedback">Feedback</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            rows={4}
            data-testid="form-message"
            value={fields.message}
            onChange={(e) => update('message', e.target.value)}
          />
        </div>
        {error && (
          <p className="error" data-testid="form-error" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="btn-primary" data-testid="form-submit">
          Submit
        </button>
      </form>

      {submitted && confirmation && (
        <div className="confirmation" data-testid="form-confirmation">
          <h3 data-testid="form-confirmation-title">Message sent</h3>
          <p data-testid="form-confirmation-text">
            Thanks, {confirmation.fullName}. We received your {confirmation.topic}{' '}
            message at {confirmation.email}.
          </p>
        </div>
      )}
    </section>
  );
}
