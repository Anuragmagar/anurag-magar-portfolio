import { useEffect, useRef, useState, type FormEvent } from 'react';
import { profile, serviceOptions } from '../data/portfolio';
import { ArrowUpRight, Check, Copy, Spark } from './Icons';
import { SplitHeading } from './SplitHeading';

interface FormState {
  name: string;
  email: string;
  service: string;
  message: string;
  project: string;
}

type FormErrors = Partial<Record<'name' | 'email' | 'message', string>>;

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  service: '',
  message: '',
  project: '',
};

export function Contact() {
  const copyTimerRef = useRef<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'sent'>('idle');

  const update = (field: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    if (field in errors) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
    if (status === 'sent') setStatus('idle');
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please tell me your name.';
    if (!form.email.trim()) nextErrors.email = 'An email address helps me reply.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'That email address doesn\u2019t look quite right.';
    }
    if (form.message.trim().length < 10) nextErrors.message = 'A little more detail, please (10+ characters).';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const subject = `Project enquiry — ${form.name.trim()}`;
    const body = [
      'Hi Anurag,',
      '',
      form.message.trim(),
      '',
      `Service: ${form.service || 'Not sure yet'}`,
      form.project.trim() ? `Project / site: ${form.project.trim()}` : '',
      '',
      `— ${form.name.trim()}`,
      form.email.trim(),
    ]
      .filter((line, index, lines) => !(line === '' && lines[index - 1] === '' && lines[index + 1] === ''))
      .join('\n');

    setStatus('sent');
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="contact section" aria-labelledby="contact-title" data-cursor-theme="dark">
      <div className="contact__bg" aria-hidden="true" />
      <div className="container contact__inner">
        <div className="section-label section-label--light contact__label" data-reveal>
          <span className="section-label__index">04</span>
          <span>Contact</span>
          <span className="section-label__line" aria-hidden="true" />
          <span className="section-label__meta">Tell me what you need</span>
        </div>

        <div className="contact__grid">
          <div className="contact__lead">
            <h2 id="contact-title" className="display display--light contact__title" data-split>
              <span>
                <SplitHeading parts={[{ text: "Let's build" }]} />
              </span>
              <span>
                <span className="contact__title-dash" aria-hidden="true">—</span>
                <SplitHeading parts={[{ text: 'something' }]} />
              </span>
              <span>
                <SplitHeading parts={[{ text: 'solid.', accent: true }]} />
              </span>
            </h2>

            <p className="contact__lede" data-reveal data-reveal-delay="0.08">
              Have a drawing, a model, a quantity takeoff or a drainage problem to solve? I work
              remotely from Nepal and take on freelance projects through Upwork. Tell me what you
              need and I&apos;ll reply with a clear scope.
            </p>

            <div className="contact__email-row" data-reveal data-reveal-delay="0.12">
              <a
                className="contact__email"
                href={`mailto:${profile.email}`}
                data-cursor="Email me"
              >
                {profile.email}
              </a>
              <button
                type="button"
                className={`contact__copy ${copied ? 'is-copied' : ''}`}
                onClick={copyEmail}
                aria-label={copied ? 'Email address copied' : 'Copy email address'}
              >
                {copied ? <Check /> : <Copy />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="contact__meta" data-reveal data-reveal-delay="0.16">
              <div className="contact__meta-item">
                <span className="eyebrow">Based in</span>
                <strong>{profile.location}</strong>
                <small>Working remotely · {profile.timezoneLabel}</small>
              </div>
              <div className="contact__meta-item">
                <span className="eyebrow">Availability</span>
                <strong>
                  <i className="pulse-dot" aria-hidden="true" /> {profile.availability}
                </strong>
                <small>Reach me through Upwork or email</small>
              </div>
            </div>

            <ul className="contact__socials" data-reveal data-reveal-delay="0.2" aria-label="Social links">
              {profile.socials.map((social) => (
                <li key={social.label}>
                  <a href={social.url} target="_blank" rel="noreferrer">
                    <span>{social.label}</span>
                    <ArrowUpRight />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="contact__form-wrap" data-reveal data-reveal-delay="0.1">
            <form className="contact-form" onSubmit={handleSubmit} noValidate data-cursor-theme="light">
              <div className="contact-form__head">
                <div>
                  <span className="eyebrow">Send a brief</span>
                  <h3>
                    Tell me what you <em>need.</em>
                  </h3>
                </div>
                <span className="contact-form__spark" aria-hidden="true">
                  <Spark />
                </span>
              </div>

              <div className="field-row">
                <div className={`field ${errors.name ? 'has-error' : ''}`}>
                  <label htmlFor="contact-name">Your name *</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Sita Sharma"
                    value={form.name}
                    onChange={(event) => update('name', event.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  />
                  {errors.name && (
                    <span className="field__error" id="contact-name-error">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className={`field ${errors.email ? 'has-error' : ''}`}>
                  <label htmlFor="contact-email">Email *</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@email.com"
                    value={form.email}
                    onChange={(event) => update('email', event.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  />
                  {errors.email && (
                    <span className="field__error" id="contact-email-error">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="field">
                <label htmlFor="contact-project">Project or site (optional)</label>
                <input
                  id="contact-project"
                  name="project"
                  type="text"
                  autoComplete="organization"
                  placeholder="Residential building, road, drainage plan…"
                  value={form.project}
                  onChange={(event) => update('project', event.target.value)}
                />
              </div>

              <fieldset className="field field--budget">
                <legend>What do you need?</legend>
                <div className="budget-chips">
                  {serviceOptions.map((option) => (
                    <button
                      key={option}
                      type="button"
                      className={`budget-chip ${form.service === option ? 'is-active' : ''}`}
                      aria-pressed={form.service === option}
                      onClick={() => update('service', form.service === option ? '' : option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className={`field ${errors.message ? 'has-error' : ''}`}>
                <label htmlFor="contact-message">Project details *</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  placeholder="Building or site type, drawings or data you have, deadline, and what you need delivered…"
                  value={form.message}
                  onChange={(event) => update('message', event.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                />
                {errors.message && (
                  <span className="field__error" id="contact-message-error">
                    {errors.message}
                  </span>
                )}
              </div>

              <button type="submit" className="contact-form__submit" data-cursor="Send">
                <span>Send the enquiry</span>
                <span className="contact-form__submit-icon">
                  <ArrowUpRight />
                </span>
              </button>

              <div className="contact-form__foot" role="status" aria-live="polite">
                {status === 'sent' ? (
                  <p className="contact-form__success">
                    <Check /> Your email draft is ready — your mail app should open with everything
                    filled in. If it doesn&apos;t, write to{' '}
                    <a href={`mailto:${profile.email}`}>{profile.email}</a>.
                  </p>
                ) : (
                  <p>
                    This opens your email app with the enquiry pre-filled. No data is stored on this
                    site. Prefer email? Write to{' '}
                    <a href={`mailto:${profile.email}`}>{profile.email}</a>.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
