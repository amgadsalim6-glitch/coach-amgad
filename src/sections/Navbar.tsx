import { Menu, MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { BrandLogo } from '../components/BrandLogo';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import { CONTACT_CONFIG } from '../data/contact';
import { DRAWER_LINKS } from '../data/siteContent';
import { getTranslations } from '../i18n';
import type { Language } from '../types/coaching';
import { getContactWhatsappUrl } from '../utils/whatsapp';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
}

export function Navbar({ lang, onToggleLang }: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const t = getTranslations(lang);
  const isRtl = lang === 'ar';

  const whatsappUrl = getContactWhatsappUrl(CONTACT_CONFIG, lang);

  useEffect(() => {
    if (!drawerOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen]);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 bg-gradient-to-b from-[#061B32]/85 via-[#061B32]/45 to-transparent backdrop-blur-[2px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          {/* Minimal Brand Wordmark */}
          <a
            href="#home"
            className="inline-flex items-center whitespace-nowrap shrink-0 rounded-md"
          >
            <BrandLogo size="md" />
          </a>

          {/* Single Transparent Language Toggle + Hamburger Menu */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <LanguageSwitcher lang={lang} onToggle={onToggleLang} />

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-controls="site-side-drawer"
              aria-label={t.nav.menuOpenLabel}
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#F4F8FC]/30 bg-transparent text-[#F4F8FC] hover:border-[#39D5F5] hover:text-[#39D5F5] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-in Side Drawer */}
      <AnimatePresence>
        {drawerOpen ? (
          <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-[#061B32]/75 backdrop-blur-sm"
            />

            {/* Drawer Panel */}
            <motion.aside
              id="site-side-drawer"
              role="dialog"
              aria-modal="true"
              aria-label={t.nav.drawerTitle}
              initial={{ x: isRtl ? '-100%' : '100%' }}
              animate={{ x: 0 }}
              exit={{ x: isRtl ? '-100%' : '100%' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-xs sm:max-w-sm h-full bg-[#092642] border-s border-[#39D5F5]/25 shadow-2xl flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#39D5F5]/15">
                  <BrandLogo size="sm" />
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label={t.nav.menuCloseLabel}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#39D5F5]/25 bg-[#061B32] text-[#F4F8FC] hover:border-[#39D5F5] hover:text-[#39D5F5] transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav aria-label={t.nav.drawerTitle} className="mt-6 space-y-1.5">
                  {DRAWER_LINKS.map((link) => (
                    <a
                      key={link.id}
                      href={link.href}
                      onClick={() => setDrawerOpen(false)}
                      className="flex items-center justify-between px-4 py-3.5 rounded-xl font-display text-xl font-bold tracking-wide text-[#F4F8FC] hover:bg-[#061B32] hover:text-[#39D5F5] transition-colors min-h-[48px]"
                    >
                      <span>{link.label[lang]}</span>
                    </a>
                  ))}
                </nav>
              </div>

              {/* Separate WhatsApp Contact Action */}
              <div className="pt-5 border-t border-[#39D5F5]/15 space-y-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setDrawerOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-[#39D5F5] text-[#061B32] font-display text-lg font-bold tracking-wider uppercase hover:bg-[#8CEBFF] transition-colors min-h-[50px]"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" />
                  <span>{t.nav.whatsappButton}</span>
                </a>
              </div>
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
