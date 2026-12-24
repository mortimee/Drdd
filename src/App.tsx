import { useCallback, useEffect, useState } from 'react';
import { ContactPage } from './components/ContactPage';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { ServicesPage } from './components/ServicesPage';
import { PageRoute } from './data/siteContent';

function parseHashRoute(): { page: PageRoute; section: 'home' | 'about' } {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'services') return { page: 'services', section: 'home' };
  if (hash === 'contact') return { page: 'contact', section: 'home' };
  if (hash === 'about') return { page: 'home', section: 'about' };
  return { page: 'home', section: 'home' };
}

export default function App() {
  const [activePage, setActivePage] = useState<PageRoute>(() => parseHashRoute().page);
  const [activeSection, setActiveSection] = useState<'home' | 'about'>(
    () => parseHashRoute().section
  );
  const [preselectedService, setPreselectedService] = useState<string>('');

  const scrollToTarget = useCallback((page: PageRoute, section?: 'about') => {
    if (page === 'home' && section === 'about') {
      window.requestAnimationFrame(() => {
        const el = document.getElementById('about');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleNavigate = useCallback(
    (page: PageRoute, section?: 'about') => {
      const nextSection = page === 'home' && section === 'about' ? 'about' : 'home';
      const nextHash =
        page === 'services'
          ? '#services'
          : page === 'contact'
            ? '#contact'
            : nextSection === 'about'
              ? '#about'
              : '#home';

      setActivePage(page);
      setActiveSection(nextSection);

      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }

      scrollToTarget(page, section);
    },
    [scrollToTarget]
  );

  const handleInquireService = useCallback(
    (serviceTitle: string) => {
      setPreselectedService(serviceTitle);
      handleNavigate('contact');
    },
    [handleNavigate]
  );

  useEffect(() => {
    const syncFromHash = () => {
      const parsed = parseHashRoute();
      setActivePage(parsed.page);
      setActiveSection(parsed.section);
      scrollToTarget(parsed.page, parsed.section === 'about' ? 'about' : undefined);
    };

    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [scrollToTarget]);

  useEffect(() => {
    if (window.location.hash === '#about') {
      window.requestAnimationFrame(() => {
        document.getElementById('about')?.scrollIntoView({ behavior: 'auto' });
      });
    }
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F4EF] text-[#0C0F14]">
      <Header
        activePage={activePage}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onInquireService={handleInquireService}
          />
        )}

        {activePage === 'services' && (
          <ServicesPage
            onInquireService={handleInquireService}
            onGoToContact={() => handleNavigate('contact')}
          />
        )}

        {activePage === 'contact' && (
          <ContactPage preselectedService={preselectedService} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
