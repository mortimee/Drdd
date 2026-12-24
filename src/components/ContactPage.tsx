import { FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { SERVICES, SITE_INFO, SOCIAL_PLATFORMS } from '../data/siteContent';

interface ContactPageProps {
  preselectedService?: string;
}

interface FormValues {
  name: string;
  contact: string;
  topic: string;
  message: string;
}

interface FormErrors {
  name?: string;
  contact?: string;
  message?: string;
}

export function ContactPage({ preselectedService = '' }: ContactPageProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [values, setValues] = useState<FormValues>({
    name: '',
    contact: '',
    topic: preselectedService || 'General Inquiry',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedDraft, setSubmittedDraft] = useState<{
    subject: string;
    body: string;
    mailtoHref: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({ ...prev, topic: preselectedService }));
      setSubmittedDraft(null);
    }
  }, [preselectedService]);

  const handleCopy = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2200);
    } catch {
      setCopiedKey(null);
    }
  };

  const validate = (form: FormValues): FormErrors => {
    const next: FormErrors = {};

    if (form.name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }

    const trimmedContact = form.contact.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
    const digitsOnly = trimmedContact.replace(/\D/g, '');
    const isPhone = digitsOnly.length >= 9 && digitsOnly.length <= 15;

    if (!trimmedContact) {
      next.contact = 'Please enter a phone number or email address.';
    } else if (!isEmail && !isPhone) {
      next.contact = 'Enter a valid email address or phone number.';
    }

    if (form.message.trim().length < 10) {
      next.message = 'Please write a short message (at least 10 characters).';
    }

    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const subject = `Light Bearer Hub Inquiry: ${values.topic}`;
    const body = [
      `Hello Light Bearer Hub,`,
      ``,
      `Name: ${values.name.trim()}`,
      `Phone / Email: ${values.contact.trim()}`,
      `Topic: ${values.topic}`,
      ``,
      `Message:`,
      values.message.trim(),
    ].join('\n');

    const mailtoHref = `mailto:${SITE_INFO.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setSubmittedDraft({ subject, body, mailtoHref });
  };

  const handleReset = () => {
    setValues({
      name: '',
      contact: '',
      topic: 'General Inquiry',
      message: '',
    });
    setErrors({});
    setSubmittedDraft(null);
  };

  const topicOptions = [
    'General Inquiry',
    ...SERVICES.map((service) => service.title),
  ];

  return (
    <div className="bg-[#F6F4EF]">
      {/* Dark Prestige Header */}
      <section className="border-b border-white/10 bg-[#0A0D12] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-sm font-medium tracking-wide text-[#DFBE7B]">
              <span className="inline-block h-px w-8 bg-[#C59B4E]" aria-hidden="true" />
              <span>Contact · {SITE_INFO.locationShort}</span>
            </div>
            <h1 className="mt-4 font-display text-[clamp(2.1rem,4vw,3.5rem)] font-semibold leading-[1.08] tracking-tight text-white">
              Direct access, from Kitale to every platform.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Call {SITE_INFO.phoneDisplay}, email {SITE_INFO.email}, use our
              Kitale home address below, or prepare your inquiry message.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Direct Channels & Kitale Address */}
            <div className="space-y-6 lg:col-span-5">
              <div className="divide-y divide-slate-200 rounded-xl border border-slate-200/90 bg-white">
                {/* Phone */}
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                    <Phone className="h-4 w-4 text-[#8A6522]" aria-hidden="true" />
                    <span>Direct Phone & WhatsApp</span>
                  </div>
                  <p className="mt-2 font-display text-2xl font-semibold tabular-nums text-[#0C0F14]">
                    {SITE_INFO.phoneDisplay}
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Call directly or open a WhatsApp conversation.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <a
                      href={SITE_INFO.phoneHref}
                      className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#0A0D12] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#8A6522] whitespace-nowrap shrink-0"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>Call Now</span>
                    </a>
                    <a
                      href={SITE_INFO.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-md bg-[#C59B4E] px-4 py-2.5 text-sm font-semibold text-[#0A0D12] transition-colors hover:bg-[#DFBE7B] whitespace-nowrap shrink-0"
                    >
                      <span>WhatsApp</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(SITE_INFO.phoneDisplay, 'phone')}
                      className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-md border border-slate-200 px-3.5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
                    >
                      {copiedKey === 'phone' ? (
                        <>
                          <Check className="h-4 w-4 text-[#8A6522]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Email */}
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                    <Mail className="h-4 w-4 text-[#8A6522]" aria-hidden="true" />
                    <span>Official Email</span>
                  </div>
                  <p className="mt-2 break-all font-display text-lg font-semibold text-[#0C0F14] sm:text-xl">
                    {SITE_INFO.email}
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    For partnerships, event coverage, and formal inquiries.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <a
                      href={SITE_INFO.emailHref}
                      className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[#0A0D12] bg-white px-4 py-2.5 text-sm font-medium text-[#0A0D12] transition-colors hover:bg-[#0A0D12] hover:text-white whitespace-nowrap shrink-0"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Email Us</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(SITE_INFO.email, 'email')}
                      className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-md border border-slate-200 px-3.5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
                    >
                      {copiedKey === 'email' ? (
                        <>
                          <Check className="h-4 w-4 text-[#8A6522]" aria-hidden="true" />
                          <span>Email Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Kitale Home Address */}
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                    <MapPin className="h-4 w-4 text-[#8A6522]" aria-hidden="true" />
                    <span>Home & Mailing Address</span>
                  </div>
                  <address className="mt-2 not-italic font-display text-lg font-semibold leading-snug text-[#0C0F14]">
                    {SITE_INFO.brandName}
                    <br />
                    {SITE_INFO.homeAddressLine1}
                    <br />
                    <span className="font-sans text-sm font-normal text-slate-600">
                      {SITE_INFO.homeAddressLine2}
                    </span>
                  </address>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          `${SITE_INFO.brandName}, ${SITE_INFO.homeAddressFull}`,
                          'address'
                        )
                      }
                      className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-md border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
                    >
                      {copiedKey === 'address' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#8A6522]" aria-hidden="true" />
                          <span>Address Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Address</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Cross-Platform Social Handles */}
                <div className="p-6">
                  <p className="text-xs font-medium text-slate-500">
                    Official Social Platforms
                  </p>
                  <ul className="mt-3 space-y-2.5 text-sm">
                    {SOCIAL_PLATFORMS.map((platform) => (
                      <li
                        key={platform.id}
                        className="flex items-center justify-between gap-3"
                      >
                        <span className="font-medium text-[#0C0F14]">
                          {platform.name}{' '}
                          <span className="font-normal text-slate-500">
                            · {platform.handle}
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy(platform.handle, `soc-${platform.id}`)
                          }
                          className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#8A6522] transition-colors hover:text-[#0C0F14] whitespace-nowrap shrink-0"
                        >
                          {copiedKey === `soc-${platform.id}` ? (
                            <>
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <span>Copy</span>
                          )}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Validated Message Form */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-slate-200/90 bg-white p-6 sm:p-8 lg:p-10">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-[#0C0F14] sm:text-3xl">
                  Write a Message
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Prepare a direct email inquiry addressed to{' '}
                  <span className="font-medium text-[#0C0F14]">
                    {SITE_INFO.email}
                  </span>
                  .
                </p>

                {submittedDraft ? (
                  <div
                    role="status"
                    className="mt-8 rounded-lg border border-[#C59B4E]/40 bg-[#F6F4EF] p-6"
                  >
                    <div className="flex items-start gap-3">
                      <Check
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#8A6522]"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-display text-xl font-semibold text-[#0C0F14]">
                          Your message is ready to send
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                          Click below to open this pre-filled email in your mail
                          app, or copy the text and send it directly to{' '}
                          <span className="font-semibold">{SITE_INFO.email}</span>.
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 rounded-md border border-slate-200 bg-white p-4 text-sm text-slate-700">
                      <p className="font-semibold text-[#0C0F14]">
                        Subject: {submittedDraft.subject}
                      </p>
                      <pre className="mt-2 whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-600">
                        {submittedDraft.body}
                      </pre>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <a
                        href={submittedDraft.mailtoHref}
                        className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#0A0D12] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#8A6522] whitespace-nowrap shrink-0"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>Open in Email App</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => handleCopy(submittedDraft.body, 'draft')}
                        className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
                      >
                        {copiedKey === 'draft' ? (
                          <>
                            <Check className="h-4 w-4 text-[#8A6522]" aria-hidden="true" />
                            <span>Message Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" aria-hidden="true" />
                            <span>Copy Message</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex min-h-11 cursor-pointer items-center px-3 text-sm font-medium text-slate-600 transition-colors hover:text-[#0C0F14] whitespace-nowrap shrink-0"
                      >
                        Write another message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-medium text-[#0C0F14]"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={values.name}
                          onChange={(e) => {
                            setValues((prev) => ({ ...prev, name: e.target.value }));
                            if (errors.name) {
                              setErrors((prev) => ({ ...prev, name: undefined }));
                            }
                          }}
                          placeholder="Full name"
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'error-name' : undefined}
                          className={`mt-1.5 block min-h-11 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#0C0F14] placeholder:text-slate-400 transition-colors ${
                            errors.name
                              ? 'border-red-600 focus:border-red-600'
                              : 'border-slate-300 focus:border-[#8A6522]'
                          }`}
                        />
                        {errors.name && (
                          <p
                            id="error-name"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.name}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-reach"
                          className="block text-sm font-medium text-[#0C0F14]"
                        >
                          Phone Number or Email
                        </label>
                        <input
                          id="contact-reach"
                          type="text"
                          value={values.contact}
                          onChange={(e) => {
                            setValues((prev) => ({
                              ...prev,
                              contact: e.target.value,
                            }));
                            if (errors.contact) {
                              setErrors((prev) => ({ ...prev, contact: undefined }));
                            }
                          }}
                          placeholder="07xx xxx xxx or you@email.com"
                          aria-invalid={Boolean(errors.contact)}
                          aria-describedby={
                            errors.contact ? 'error-contact' : undefined
                          }
                          className={`mt-1.5 block min-h-11 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#0C0F14] placeholder:text-slate-400 transition-colors ${
                            errors.contact
                              ? 'border-red-600 focus:border-red-600'
                              : 'border-slate-300 focus:border-[#8A6522]'
                          }`}
                        />
                        {errors.contact && (
                          <p
                            id="error-contact"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.contact}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block text-sm font-medium text-[#0C0F14]"
                      >
                        Service or Topic
                      </label>
                      <select
                        id="contact-topic"
                        value={values.topic}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, topic: e.target.value }))
                        }
                        className="mt-1.5 block min-h-11 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0C0F14] transition-colors focus:border-[#8A6522]"
                      >
                        {topicOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-medium text-[#0C0F14]"
                      >
                        How can we help?
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={values.message}
                        onChange={(e) => {
                          setValues((prev) => ({
                            ...prev,
                            message: e.target.value,
                          }));
                          if (errors.message) {
                            setErrors((prev) => ({ ...prev, message: undefined }));
                          }
                        }}
                        placeholder="Share a brief note about your inquiry, event, or collaboration..."
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={
                          errors.message ? 'error-message' : undefined
                        }
                        className={`mt-1.5 block w-full resize-y rounded-md border bg-white px-3.5 py-2.5 text-sm leading-relaxed text-[#0C0F14] placeholder:text-slate-400 transition-colors ${
                          errors.message
                            ? 'border-red-600 focus:border-red-600'
                            : 'border-slate-300 focus:border-[#8A6522]'
                        }`}
                      />
                      {errors.message && (
                        <p
                          id="error-message"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <button
                        type="submit"
                        className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md bg-[#0A0D12] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#8A6522] whitespace-nowrap shrink-0"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>Prepare Email Message</span>
                      </button>

                      <p className="text-xs text-slate-500">
                        Prefer talking? Call{' '}
                        <a
                          href={SITE_INFO.phoneHref}
                          className="font-semibold tabular-nums text-[#0C0F14] hover:text-[#8A6522]"
                        >
                          {SITE_INFO.phoneDisplay}
                        </a>
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
