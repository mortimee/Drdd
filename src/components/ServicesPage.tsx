import { useState } from 'react';
import { ArrowRight, Check, Phone } from 'lucide-react';
import {
  PROCESS_STEPS,
  SERVICE_CATEGORIES,
  ServiceCategory,
  SERVICES,
  SITE_IMAGES,
  SITE_INFO,
} from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

interface ServicesPageProps {
  onInquireService: (serviceTitle: string) => void;
  onGoToContact: () => void;
}

export function ServicesPage({
  onInquireService,
  onGoToContact,
}: ServicesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('all');

  const filteredServices =
    selectedCategory === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === selectedCategory);

  return (
    <div className="bg-[#F6F4EF]">
      {/* Dark Prestige Page Header */}
      <section className="border-b border-white/10 bg-[#0A0D12] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 text-sm font-medium tracking-wide text-[#DFBE7B]">
              <span className="inline-block h-px w-8 bg-[#C59B4E]" aria-hidden="true" />
              <span>Services · {SITE_INFO.brandName}</span>
            </div>
            <h1 className="mt-4 font-display text-[clamp(2.1rem,4vw,3.5rem)] font-semibold leading-[1.08] tracking-tight text-white">
              Structured services built for lasting visibility and trust.
            </h1>
            <p className="mt-5 max-w-prose text-base leading-relaxed text-slate-300 sm:text-lg">
              Supporting individuals, local ventures, and community initiatives
              from {SITE_INFO.homeAddressLine1}. Call{' '}
              <a
                href={SITE_INFO.phoneHref}
                className="font-semibold tabular-nums text-[#DFBE7B] underline decoration-[#C59B4E]/50 underline-offset-4 transition-colors hover:text-white"
              >
                {SITE_INFO.phoneDisplay}
              </a>{' '}
              or pick any offering below to start a direct inquiry.
            </p>
          </div>

          {/* Interactive Filter Control */}
          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
            <div
              role="tablist"
              aria-label="Filter services by category"
              className="flex flex-wrap items-center gap-1 rounded-lg bg-white/10 p-1"
            >
              {SERVICE_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`min-h-10 cursor-pointer rounded-md px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#C59B4E] text-[#0A0D12]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>

            <p className="text-xs font-medium tabular-nums text-slate-400">
              Showing {filteredServices.length} of {SERVICES.length} services
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Service List */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="divide-y divide-slate-200 rounded-xl border border-slate-200/90 bg-white">
            {filteredServices.map((service) => (
              <article
                key={service.id}
                className="grid gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10"
              >
                <div className="lg:col-span-5">
                  <p className="text-xs font-medium text-slate-500">
                    {service.categoryLabel} · {service.deliveryMode}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#0C0F14]">
                    <span className="tabular-nums text-[#8A6522]">
                      {service.number}.
                    </span>{' '}
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {service.summary}
                  </p>
                  <p className="mt-4 text-xs leading-relaxed text-slate-500">
                    <strong className="font-semibold text-slate-700">
                      Best suited for:
                    </strong>{' '}
                    {service.idealFor}
                  </p>
                </div>

                <div className="flex flex-col justify-between gap-6 lg:col-span-7 lg:border-l lg:border-slate-200 lg:pl-10">
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#0C0F14]">
                      What is included
                    </h3>
                    <ul className="mt-3 space-y-2.5">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#8A6522]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() => onInquireService(service.title)}
                      className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md bg-[#0A0D12] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#8A6522] whitespace-nowrap shrink-0"
                    >
                      <span>Inquire About This Service</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <a
                      href={SITE_INFO.phoneHref}
                      className="inline-flex min-h-11 items-center gap-1.5 px-2 text-sm font-medium text-slate-700 transition-colors hover:text-[#8A6522] whitespace-nowrap shrink-0"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span className="tabular-nums">Call {SITE_INFO.phoneDisplay}</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Context Strip */}
      <section className="border-t border-slate-200 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <figure className="overflow-hidden rounded-xl bg-[#F6F4EF]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <ResilientImage
                  src={SITE_IMAGES.digitalService.src}
                  alt={SITE_IMAGES.digitalService.alt}
                  fallbackTitle={SITE_IMAGES.digitalService.fallbackTitle}
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="px-5 py-4 text-sm text-slate-700">
                Organized digital page planning, clear announcements, and timely
                audience responses across all platforms.
              </figcaption>
            </figure>

            <figure className="overflow-hidden rounded-xl bg-[#F6F4EF]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <ResilientImage
                  src={SITE_IMAGES.communityService.src}
                  alt={SITE_IMAGES.communityService.alt}
                  fallbackTitle={SITE_IMAGES.communityService.fallbackTitle}
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="px-5 py-4 text-sm text-slate-700">
                Dedicated local collaboration supporting events, ventures, and
                people across Kitale.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="border-t border-slate-200 bg-[#F6F4EF] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-[#8A6522]">
              Simple Process
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,3vw,2.5rem)] font-semibold tracking-tight text-[#0C0F14]">
              How to get started
            </h2>
          </div>

          <div className="mt-10 grid gap-8 border-t border-slate-300/80 pt-8 md:grid-cols-3">
            {PROCESS_STEPS.map((step) => (
              <div key={step.number}>
                <p className="font-display text-lg font-semibold tabular-nums text-[#8A6522]">
                  {step.number}.
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#0C0F14]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-6 rounded-xl bg-[#0A0D12] p-7 text-white sm:p-10">
            <div>
              <h3 className="font-display text-2xl font-semibold text-white">
                Not sure which service fits your goal?
              </h3>
              <p className="mt-1.5 text-sm text-slate-300">
                Reach out directly by phone, email, or visit details in{' '}
                {SITE_INFO.homeAddressLine1}.
              </p>
            </div>

            <button
              type="button"
              onClick={onGoToContact}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md bg-[#C59B4E] px-6 py-2.5 text-sm font-semibold text-[#0A0D12] transition-colors hover:bg-[#DFBE7B] whitespace-nowrap shrink-0"
            >
              <span>Go to Contact Page</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
