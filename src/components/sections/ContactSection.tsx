import {
  AlertCircle,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { PROFILE } from '../../data/portfolio';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { FadeIn } from '../ui/MotionPrimitives';
import { SectionHeading } from '../ui/SectionHeading';
import { SocialIcon } from '../ui/SocialIcons';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please enter a subject.';
  } else if (values.subject.trim().length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please enter your message.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  return errors;
}

/**
 * Contact section with direct contact details, validated message form,
 * honest mailto draft feedback, and GitHub/email links.
 */
export function ContactSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'drafted' | 'error'>('idle');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status !== 'idle') {
      setStatus('idle');
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      return;
    }

    setErrors({});
    const encodedSubject = encodeURIComponent(values.subject.trim());
    const encodedBody = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`,
    );

    window.location.href = `mailto:${PROFILE.email}?subject=${encodedSubject}&body=${encodedBody}`;
    setStatus('drafted');
  };

  const inputBaseClass =
    'mt-2 w-full rounded-lg border bg-[#0B1120] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#64748B] transition-colors focus:outline-none';

  return (
    <section
      id="contact"
      className="border-b border-slate-800/80 bg-[#0B1120] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="06 / Contact"
            title="Let's Connect and Build Something Meaningful."
            description="I'm always interested in connecting with developers, technology enthusiasts, and organizations working on innovative projects. Feel free to reach out if you would like to discuss an opportunity, collaboration, or project."
          />
        </FadeIn>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Details */}
          <div className="lg:col-span-5">
            <FadeIn>
              <Card className="h-full bg-[#111827]">
                <h3 className="text-base font-semibold text-[#F8FAFC]">
                  Contact Information
                </h3>
                <p className="mt-1.5 text-sm text-[#94A3B8]">
                  Reach out directly via email, phone, or GitHub.
                </p>

                <div className="mt-6 space-y-4">
                  {/* Email with Copy */}
                  <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-800 bg-[#0B1120] px-3.5 py-3">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="flex min-w-0 items-center gap-2.5 text-xs font-mono text-[#F8FAFC] hover:text-[#60A5FA] transition-colors"
                    >
                      <Mail
                        className="h-4 w-4 shrink-0 text-[#3B82F6]"
                        aria-hidden="true"
                      />
                      <span className="truncate">{PROFILE.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex shrink-0 items-center gap-1 rounded-md border border-slate-700/80 bg-[#111827] px-2.5 py-1 text-xs font-medium text-[#94A3B8] transition-colors hover:text-[#F8FAFC] cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check
                            className="h-3.5 w-3.5 text-emerald-400"
                            aria-hidden="true"
                          />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>

                  {/* Phone */}
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-3 rounded-lg border border-slate-800 bg-[#0B1120] px-3.5 py-3 text-sm text-[#94A3B8] transition-colors hover:border-[#3B82F6]/35 hover:text-[#F8FAFC]"
                  >
                    <Phone
                      className="h-4 w-4 shrink-0 text-[#3B82F6]"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs">{PROFILE.phone}</span>
                  </a>

                  {/* Location */}
                  <div className="flex items-center gap-3 rounded-lg border border-slate-800 bg-[#0B1120] px-3.5 py-3 text-sm text-[#94A3B8]">
                    <MapPin
                      className="h-4 w-4 shrink-0 text-[#3B82F6]"
                      aria-hidden="true"
                    />
                    <span className="text-xs">{PROFILE.location}</span>
                  </div>
                </div>

                {/* Direct Social Links */}
                <div className="mt-6 border-t border-slate-800/80 pt-5">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#94A3B8]">
                    Direct Links
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {PROFILE.socials.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target={social.platform === 'email' ? undefined : '_blank'}
                        rel={
                          social.platform === 'email'
                            ? undefined
                            : 'noopener noreferrer'
                        }
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-[#0B1120] px-3.5 py-2 text-xs font-medium text-[#94A3B8] transition-colors hover:border-[#3B82F6]/40 hover:text-[#F8FAFC]"
                      >
                        <SocialIcon platform={social.platform} />
                        {social.label}
                      </a>
                    ))}
                  </div>
                </div>
              </Card>
            </FadeIn>
          </div>

          {/* Validated Contact Form */}
          <div className="lg:col-span-7">
            <FadeIn delay={0.08}>
              <Card className="bg-[#111827]">
                <form noValidate onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#94A3B8]"
                      >
                        Name <span className="text-[#3B82F6]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={values.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? 'contact-name-error' : undefined
                        }
                        className={`${inputBaseClass} ${
                          errors.name
                            ? 'border-red-500/70 focus:border-red-400'
                            : 'border-slate-800 focus:border-[#3B82F6]'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          className="mt-1.5 text-xs text-red-400"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#94A3B8]"
                      >
                        Email <span className="text-[#3B82F6]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? 'contact-email-error' : undefined
                        }
                        className={`${inputBaseClass} ${
                          errors.email
                            ? 'border-red-500/70 focus:border-red-400'
                            : 'border-slate-800 focus:border-[#3B82F6]'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-1.5 text-xs text-red-400"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium text-[#94A3B8]"
                    >
                      Subject <span className="text-[#3B82F6]">*</span>
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={values.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      placeholder="Project inquiry, QA opportunity, or collaboration"
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={
                        errors.subject ? 'contact-subject-error' : undefined
                      }
                      className={`${inputBaseClass} ${
                        errors.subject
                          ? 'border-red-500/70 focus:border-red-400'
                          : 'border-slate-800 focus:border-[#3B82F6]'
                      }`}
                    />
                    {errors.subject && (
                      <p
                        id="contact-subject-error"
                        className="mt-1.5 text-xs text-red-400"
                      >
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#94A3B8]"
                    >
                      Message <span className="text-[#3B82F6]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Share details about your project, role, or question..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'contact-message-error' : undefined
                      }
                      className={`${inputBaseClass} resize-y ${
                        errors.message
                          ? 'border-red-500/70 focus:border-red-400'
                          : 'border-slate-800 focus:border-[#3B82F6]'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        className="mt-1.5 text-xs text-red-400"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-3">
                    <Button type="submit" variant="primary" size="md">
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Compose Email
                    </Button>

                    {status === 'error' && (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 rounded-lg border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300"
                      >
                        <AlertCircle
                          className="mt-0.5 h-4 w-4 shrink-0 text-red-400"
                          aria-hidden="true"
                        />
                        <span>
                          Please fix the highlighted fields before continuing.
                        </span>
                      </div>
                    )}

                    {status === 'drafted' && (
                      <div
                        role="status"
                        className="flex items-start gap-2.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-300"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                          aria-hidden="true"
                        />
                        <span>
                          Your default email client was opened with a pre-filled
                          draft to{' '}
                          <strong className="font-medium text-white">
                            {PROFILE.email}
                          </strong>{' '}
                          (no backend mail server is connected on this static
                          site).
                        </span>
                      </div>
                    )}
                  </div>
                </form>
              </Card>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
