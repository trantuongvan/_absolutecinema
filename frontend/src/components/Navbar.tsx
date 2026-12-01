import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useI18n } from '@/i18n/LanguageContext';
import { BrandLogo } from './BrandLogo';
import { SearchModal } from './SearchModal';

export function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const { locale, setLocale, t } = useI18n();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const navItems = [
    { label: t.nav.home, to: '/' },
    { label: t.nav.moviesAndShows, to: '/movies-and-shows' },
    { label: t.nav.support, to: '/support' },
    { label: t.nav.subscriptions, to: '/subscriptions' },
  ];

  const isNavItemActive = (to: string) => {
    if (to === '/') return location.pathname === '/';
    if (to === '/movies-and-shows') {
      return (
        location.pathname.startsWith('/movies') ||
        location.pathname.startsWith('/shows')
      );
    }
    return location.pathname.startsWith(to);
  };

  const renderLanguageToggle = (compact = false) => (
    <div
      role="group"
      aria-label="Language"
      className="inline-flex items-center gap-[2px] rounded-[8px] border border-[#262626] bg-[#0f0f0f] p-[3px]"
    >
      {(['vi', 'en'] as const).map((code) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLocale(code)}
            aria-pressed={active}
            className={`rounded-[6px] uppercase font-semibold transition-colors ${
              compact ? 'px-2 py-1 text-[11px]' : 'px-2.5 py-1 text-[12px] xl:text-[13px]'
            } ${
              active
                ? 'bg-[#ffc300] text-[#0f0f0f]'
                : 'text-[#999999] hover:text-white'
            }`}
          >
            {code}
          </button>
        );
      })}
    </div>
  );

  return (
    <>
      <header
        className={`w-full z-40 ${
          isHome ? 'absolute top-0 left-0 right-0' : 'relative bg-[#141414]'
        }`}
      >
        <div className="app-container flex items-center justify-between py-6 lg:py-[22px] xl:py-[30px]">
          <BrandLogo />

          {/* Desktop Centered Nav Pill */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-3 xl:gap-[24px] rounded-[12px] border-4 border-[#1f1f1f] bg-[#0f0f0f] p-[8px] xl:p-[10px]"
          >
            {navItems.map((item) => {
              const active = isNavItemActive(item.to);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={`rounded-[8px] px-4 py-2.5 xl:px-[24px] xl:py-[14px] text-[14px] xl:text-[18px] leading-[1.5] whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#1a1a1a] border border-[#ffc300]/35 font-semibold text-[#ffc300]'
                      : 'text-[#bfbfbf] hover:text-white font-normal'
                  }`}
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          {/* Desktop Action Icons + Language Toggle */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-[24px] relative">
            {renderLanguageToggle()}

            <button
              type="button"
              onClick={() => {
                setNotifOpen(false);
                setSearchOpen(true);
              }}
              aria-label={t.nav.openSearch}
              className="flex items-center justify-center rounded-[8px] p-1 transition-opacity hover:opacity-80"
            >
              <img
                src="/assets/figma/icons/e37ea.svg"
                alt={t.nav.openSearch}
                className="size-6 xl:size-[34px]"
              />
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((prev) => !prev)}
                aria-label={t.nav.notifications}
                className="flex items-center justify-center rounded-[8px] p-1 transition-opacity hover:opacity-80"
              >
                <img
                  src="/assets/figma/icons/8a183.svg"
                  alt={t.nav.notifications}
                  className="size-6 xl:size-[34px]"
                />
              </button>

              {notifOpen && (
                <div className="absolute right-0 top-full mt-3 w-72 rounded-[12px] border border-[#262626] bg-[#0f0f0f] p-4 shadow-2xl z-50">
                  <div className="flex items-center justify-between pb-2 border-b border-[#262626]">
                    <span className="text-[14px] font-semibold text-white">
                      {t.nav.notifications}
                    </span>
                    <button
                      type="button"
                      onClick={() => setNotifOpen(false)}
                      className="text-[12px] text-[#999999] hover:text-white"
                    >
                      {t.nav.close}
                    </button>
                  </div>
                  <div className="mt-3 space-y-2.5 text-[13px] text-[#bfbfbf]">
                    <p className="rounded-[8px] bg-[#141414] p-2.5 border border-[#1f1f1f]">
                      <span className="font-semibold text-white">
                        {t.nav.notifItem1Title}
                      </span>{' '}
                      {t.nav.notifItem1Body}
                    </p>
                    <p className="rounded-[8px] bg-[#141414] p-2.5 border border-[#1f1f1f]">
                      {t.nav.notifItem2Prefix}
                      <span className="font-semibold text-white">
                        {t.nav.notifItem2Brand}
                      </span>
                      {t.nav.notifItem2Suffix}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Controls: Compact VI/EN + Hamburger */}
          <div className="flex lg:hidden items-center gap-2.5">
            {renderLanguageToggle(true)}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={t.nav.toggleMenu}
              aria-expanded={mobileOpen}
              className="flex items-center justify-center rounded-[6px] border-[3px] border-[#262626] bg-[#1a1a1a] p-3"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                {mobileOpen ? (
                  <path
                    d="M6 6L18 18M6 18L18 6"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                ) : (
                  <path
                    d="M3 6H21M3 12H21M12 18H21"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#262626] bg-[#0f0f0f] px-4 py-4">
            <nav className="flex flex-col gap-2">
              {navItems.map((item) => {
                const active = isNavItemActive(item.to);
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-[8px] px-4 py-3 text-[16px] ${
                      active
                        ? 'bg-[#1a1a1a] border border-[#ffc300]/30 font-semibold text-[#ffc300]'
                        : 'text-[#bfbfbf] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </NavLink>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setSearchOpen(true);
                }}
                className="mt-2 flex items-center gap-3 rounded-[8px] border border-[#262626] bg-[#141414] px-4 py-3 text-[15px] text-[#bfbfbf]"
              >
                <img src="/assets/figma/icons/e37ea.svg" alt="" className="size-5" />
                {t.nav.searchButtonMobile}
              </button>
            </nav>
          </div>
        )}
      </header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
