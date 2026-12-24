import { Mail, MapPin, Phone } from 'lucide-react';
import { PageRoute, SITE_INFO, SOCIAL_PLATFORMS } from '../data/siteContent';

interface FooterProps {
  onNavigate: (page: PageRoute, section?: 'about') => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#0A0D12] text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <p className="font-display text-2xl font-semibold tracking-tight text-white">
              {SITE_INFO.brandName}
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-400">
              Official digital home connecting our audience across Facebook,
              WhatsApp, Instagram, TikTok, and YouTube from{' '}
              {SITE_INFO.locationShort}.
            </p>
          </div>

          <div className="md:col-span-2">
            <h2 className="font-display text-base font-semibold text-white">
              Pages
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="cursor-pointer transition-colors hover:text-[#DFBE7B]"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'about')}
                  className="cursor-pointer transition-colors hover:text-[#DFBE7B]"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="cursor-pointer transition-colors hover:text-[#DFBE7B]"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="cursor-pointer transition-colors hover:text-[#DFBE7B]"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-display text-base font-semibold text-white">
              Platforms
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              {SOCIAL_PLATFORMS.map((platform) => (
                <li key={platform.id} className="flex items-center justify-between gap-2">
                  <span className="text-slate-300">{platform.name}</span>
                  <span className="text-xs text-slate-500">{platform.handle}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-display text-base font-semibold text-white">
              Headquarters & Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li>
                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#DFBE7B]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#C59B4E]" aria-hidden="true" />
                  <span className="tabular-nums text-slate-200">{SITE_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_INFO.emailHref}
                  className="inline-flex items-start gap-2.5 break-all transition-colors hover:text-[#DFBE7B]"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B4E]" aria-hidden="true" />
                  <span className="text-slate-200">{SITE_INFO.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B4E]" aria-hidden="true" />
                <address className="not-italic leading-relaxed text-slate-300">
                  {SITE_INFO.homeAddressLine1}
                  <br />
                  {SITE_INFO.homeAddressLine2}
                </address>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE_INFO.brandName}. All rights
            reserved.
          </p>
          <p>{SITE_INFO.homeAddressFull}</p>
        </div>
      </div>
    </footer>
  );
}
