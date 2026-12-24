import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  ABOUT_PRINCIPLES,
  PageRoute,
  SERVICES,
  SITE_IMAGES,
  SITE_INFO,
  SOCIAL_PLATFORMS,
} from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

interface HomePageProps {
  onNavigate: (page: PageRoute, section?: 'about') => void;
  onInquireService: (serviceTitle: string) => void;
}

export function HomePage({ onNavigate, onInquireService }: HomePageProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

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

  return (
    <div>
      {/* Monumental Editorial Hero */}
      <section className="relative overflow-hidden bg-[#0A0D12] text-white">
        {/* Background photography with measured dark scrim */}
        <div className="absolute inset-0">
          <ResilientImage
            src={SITE_IMAGES.hero.src}
            alt={SITE_IMAGES.hero.alt}
            fallbackTitle={SITE_IMAGES.hero.fallbackTitle}
            className="h-full w-full object-cover object-center opacity-55"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0A0D12]/95 via-[#0A0D12]/78 to-[#0A0D12]/38"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0A0D12] via-transparent to-[#0A0D12]/35"
          />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-16 sm:px-6 sm:pb-14 sm:pt-24 lg:px-8 lg:pb-16 lg:pt-28">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 text-sm font-medium tracking-wide text-[#DFBE7B]">
              <span className="inline-block h-px w-8 bg-[#C59B4E]" aria-hidden="true" />
              <span>Kitale, Trans Nzoia County · Official Brand Hub</span>
            </div>

            <h1 className="mt-6 font-display text-[clamp(2.5rem,5.2vw,4.5rem)] font-semibold leading-[1.06] tracking-tight text-white">
              Light Bearer Hub.
              <span className="mt-1 block font-medium italic text-[#DFBE7B]">
                One destination across every platform.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Built in Kitale to anchor our presence across Facebook, WhatsApp,
              Instagram, TikTok, and YouTube. Reach us directly for services,
              partnerships, and community inquiries.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-md bg-[#C59B4E] px-7 py-3 text-sm font-semibold text-[#0A0D12] transition-colors hover:bg-[#DFBE7B] whitespace-nowrap shrink-0"
              >
                <span>Contact Us</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-md border border-white/25 bg-white/5 px-6 py-3 text-sm font-medium text-white backdrop-blur-xs transition-colors hover:border-[#C59B4E] hover:bg-white/10 whitespace-nowrap shrink-0"
              >
                <span>Explore Services</span>
              </button>
            </div>
          </div>

          {/* 4-Column Signature Contact & Address Strip */}
          <div className="mt-16 grid grid-cols-1 gap-6 border-t border-white/15 pt-8 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-8">
            <div className="flex flex-col justify-between">
              <p className="text-xs font-medium tracking-wide text-slate-400">
                Direct Telephone
              </p>
              <div className="mt-2 flex items-center justify-between gap-2">
                <a
                  href={SITE_INFO.phoneHref}
                  className="font-display text-xl font-semibold tabular-nums text-white transition-colors hover:text-[#DFBE7B]"
                >
                  {SITE_INFO.phoneDisplay}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(SITE_INFO.phoneDisplay, 'hero-phone')}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-slate-300 transition-colors hover:text-[#DFBE7B] whitespace-nowrap shrink-0"
                  aria-label="Copy phone number"
                >
                  {copiedKey === 'hero-phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#DFBE7B]" aria-hidden="true" />
                      <span className="text-[#DFBE7B]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-between">
              <p className="text-xs font-medium tracking-wide text-slate-400">
                Direct Email
              </p>
              <div className="mt-2 flex items-center justify-between gap-2">
                <a
                  href={SITE_INFO.emailHref}
                  className="truncate text-sm font-semibold text-white transition-colors hover:text-[#DFBE7B]"
                  title={SITE_INFO.email}
                >
                  {SITE_INFO.email}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(SITE_INFO.email, 'hero-email')}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-slate-300 transition-colors hover:text-[#DFBE7B] whitespace-nowrap shrink-0"
                  aria-label="Copy email address"
                >
                  {copiedKey === 'hero-email' ? (
                    <Check className="h-3.5 w-3.5 text-[#DFBE7B]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-between">
              <p className="text-xs font-medium tracking-wide text-slate-400">
                Kitale Home Address
              </p>
              <div className="mt-2 flex items-start justify-between gap-2">
                <address className="not-italic text-sm font-semibold leading-snug text-white">
                  {SITE_INFO.homeAddressLine1}
                </address>
                <button
                  type="button"
                  onClick={() => handleCopy(SITE_INFO.homeAddressFull, 'hero-address')}
                  className="mt-0.5 inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-slate-300 transition-colors hover:text-[#DFBE7B] whitespace-nowrap shrink-0"
                  aria-label="Copy Kitale address"
                >
                  {copiedKey === 'hero-address' ? (
                    <Check className="h-3.5 w-3.5 text-[#DFBE7B]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-between">
              <p className="text-xs font-medium tracking-wide text-slate-400">
                Social Handle
              </p>
              <div className="mt-2 flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-white">
                  {SITE_INFO.socialHandle}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(SITE_INFO.socialHandle, 'hero-handle')}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-slate-300 transition-colors hover:text-[#DFBE7B] whitespace-nowrap shrink-0"
                  aria-label="Copy social handle"
                >
                  {copiedKey === 'hero-handle' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#DFBE7B]" aria-hidden="true" />
                      <span className="text-[#DFBE7B]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="scroll-mt-20 border-b border-slate-200/80 bg-[#F6F4EF] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="h-full min-h-[300px] overflow-hidden rounded-xl bg-slate-200">
                <ResilientImage
                  src={SITE_IMAGES.about.src}
                  alt={SITE_IMAGES.about.alt}
                  fallbackTitle={SITE_IMAGES.about.fallbackTitle}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-sm font-semibold tracking-wide text-[#8A6522]">
                About Light Bearer Hub
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3.3vw,2.85rem)] font-semibold leading-[1.14] tracking-tight text-[#0C0F14]">
                A flagship presence built in Kitale for serious connection.
              </h2>

              <p className="mt-6 max-w-prose text-base leading-relaxed text-slate-700">
                Light Bearer Hub began on Facebook with a clear standard: deliver
                steady value, communicate openly, and make it effortless for
                people to reach a real person. Today, this site serves as our
                central address across every social channel—giving followers,
                partners, and local clients one polished destination for our
                story, services, phone line, email, and Kitale location.
              </p>

              <p className="mt-4 max-w-prose text-base leading-relaxed text-slate-700">
                Whether you discovered us through a Facebook post, a WhatsApp
                referral, Instagram, TikTok, or YouTube, everything you need to
                work with us is right here.
              </p>

              <div className="mt-10 grid gap-8 border-t border-slate-300/80 pt-8 sm:grid-cols-3">
                {ABOUT_PRINCIPLES.map((item) => (
                  <div key={item.number}>
                    <p className="font-display text-lg font-semibold tabular-nums text-[#8A6522]">
                      {item.number}.
                    </p>
                    <h3 className="mt-2 font-display text-lg font-semibold text-[#0C0F14]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Across All Social Platforms Section */}
      <section className="bg-[#0A0D12] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 border-b border-white/15 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium tracking-wide text-[#DFBE7B]">
                Social Directory · Link in Bio
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3.3vw,2.75rem)] font-semibold leading-[1.12] tracking-tight text-white">
                Follow and reach us across every platform.
              </h2>
            </div>

            <button
              type="button"
              onClick={() => handleCopy(SITE_INFO.bioLine, 'bio-line')}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md border border-[#C59B4E]/60 bg-transparent px-5 py-2.5 text-sm font-medium text-[#DFBE7B] transition-colors hover:bg-[#C59B4E] hover:text-[#0A0D12] whitespace-nowrap shrink-0"
            >
              {copiedKey === 'bio-line' ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Bio Details Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy Social Bio Line</span>
                </>
              )}
            </button>
          </div>

          <div className="divide-y divide-white/10">
            {SOCIAL_PLATFORMS.map((platform) => (
              <div
                key={platform.id}
                className="flex flex-col justify-between gap-4 py-6 sm:flex-row sm:items-center sm:gap-8"
              >
                <div className="grid flex-1 gap-1 sm:grid-cols-12 sm:items-center sm:gap-6">
                  <div className="sm:col-span-3">
                    <h3 className="font-display text-xl font-semibold text-white">
                      {platform.name}
                    </h3>
                  </div>
                  <div className="sm:col-span-3">
                    <p className="text-sm font-medium tabular-nums text-[#DFBE7B]">
                      {platform.handle}
                    </p>
                  </div>
                  <div className="sm:col-span-6">
                    <p className="text-sm leading-relaxed text-slate-400">
                      {platform.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {platform.actionHref && (
                    <a
                      href={platform.actionHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-md bg-[#C59B4E] px-4 py-2 text-xs font-semibold text-[#0A0D12] transition-colors hover:bg-[#DFBE7B] whitespace-nowrap shrink-0"
                    >
                      <span>{platform.actionLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(platform.handle, `social-${platform.id}`)
                    }
                    className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-md border border-white/20 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-[#C59B4E] hover:text-[#DFBE7B] whitespace-nowrap shrink-0"
                  >
                    {copiedKey === `social-${platform.id}` ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#DFBE7B]" aria-hidden="true" />
                        <span className="text-[#DFBE7B]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{platform.copyLabel}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold tracking-wide text-[#8A6522]">
                Selected Services
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3.3vw,2.75rem)] font-semibold leading-[1.12] tracking-tight text-[#0C0F14]">
                Structured digital presence, local visibility, and personal guidance.
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md border border-[#0C0F14] bg-white px-5 py-2.5 text-sm font-medium text-[#0C0F14] transition-colors hover:bg-[#0C0F14] hover:text-white whitespace-nowrap shrink-0"
            >
              <span>View Full Services Page</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <article className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-[#F6F4EF] lg:col-span-7">
              <div className="aspect-[16/10] w-full overflow-hidden bg-slate-200">
                <ResilientImage
                  src={SITE_IMAGES.digitalService.src}
                  alt={SITE_IMAGES.digitalService.alt}
                  fallbackTitle={SITE_IMAGES.digitalService.fallbackTitle}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <p className="text-xs font-medium text-slate-600">
                    {SERVICES[0].categoryLabel} · {SERVICES[0].deliveryMode}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#0C0F14]">
                    {SERVICES[0].number}. {SERVICES[0].title}
                  </h3>
                  <p className="mt-3 max-w-prose text-sm leading-relaxed text-slate-700 sm:text-base">
                    {SERVICES[0].summary}
                  </p>
                </div>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onInquireService(SERVICES[0].title)}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#8A6522] transition-colors hover:text-[#0C0F14] whitespace-nowrap shrink-0"
                  >
                    <span>Inquire about this service</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>

            <article className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-[#F6F4EF] lg:col-span-5">
              <div className="aspect-[4/3] w-full overflow-hidden bg-slate-200">
                <ResilientImage
                  src={SITE_IMAGES.communityService.src}
                  alt={SITE_IMAGES.communityService.alt}
                  fallbackTitle={SITE_IMAGES.communityService.fallbackTitle}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <p className="text-xs font-medium text-slate-600">
                    {SERVICES[2].categoryLabel} · {SERVICES[2].deliveryMode}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-[#0C0F14]">
                    {SERVICES[2].number}. {SERVICES[2].title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">
                    {SERVICES[2].summary}
                  </p>
                </div>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onInquireService(SERVICES[2].title)}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#8A6522] transition-colors hover:text-[#0C0F14] whitespace-nowrap shrink-0"
                  >
                    <span>Inquire about this service</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          </div>

          <div className="mt-10 divide-y divide-slate-200 border-t border-b border-slate-200">
            {[SERVICES[1], SERVICES[4]].map((service) => (
              <div
                key={service.id}
                className="flex flex-col justify-between gap-4 py-6 sm:flex-row sm:items-center sm:gap-8"
              >
                <div className="max-w-2xl">
                  <p className="text-xs font-medium text-slate-500">
                    {service.categoryLabel} · {service.deliveryMode}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[#0C0F14]">
                    {service.number}. {service.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {service.summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onInquireService(service.title)}
                  className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 self-start text-sm font-semibold text-[#0C0F14] transition-colors hover:text-[#8A6522] sm:self-center whitespace-nowrap shrink-0"
                >
                  <span>Inquire</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Address & Direct Contact Band */}
      <section className="border-t border-slate-200 bg-[#F6F4EF] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 rounded-xl bg-[#0A0D12] p-8 text-white sm:p-12 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium tracking-wide text-[#DFBE7B]">
                Direct Inquiries · {SITE_INFO.locationShort}
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.6rem)] font-semibold leading-tight tracking-tight text-white">
                Ready to collaborate or speak directly?
              </h2>
              <div className="mt-5 flex items-start gap-2.5 text-sm leading-relaxed text-slate-300">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B4E]" aria-hidden="true" />
                <address className="not-italic">
                  {SITE_INFO.homeAddressFull}
                </address>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#C59B4E] px-6 py-3 text-sm font-semibold text-[#0A0D12] transition-colors hover:bg-[#DFBE7B] whitespace-nowrap shrink-0"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span className="tabular-nums">Call {SITE_INFO.phoneDisplay}</span>
              </a>

              <a
                href={SITE_INFO.emailHref}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-white/25 bg-transparent px-6 py-3 text-sm font-medium text-white transition-colors hover:border-[#C59B4E] hover:text-[#DFBE7B] whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send Email</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
