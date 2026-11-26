import { Link } from 'react-router-dom';
import { useI18n } from '@/i18n/LanguageContext';

export function Footer() {
  const { t } = useI18n();
  const c = t.footer.columns;

  const footerColumns = [
    {
      title: c.home.title,
      links: [
        { label: c.home.categories, to: '/#categories' },
        { label: c.home.devices, to: '/#devices' },
        { label: c.home.pricing, to: '/#pricing' },
        { label: c.home.faq, to: '/#faq' },
      ],
    },
    {
      title: c.movies.title,
      links: [
        { label: c.movies.genres, to: '/movies-and-shows#movies-genres' },
        { label: c.movies.trending, to: '/movies-and-shows#movies-trending' },
        { label: c.movies.newRelease, to: '/movies-and-shows#movies-new-releases' },
        { label: c.movies.popular, to: '/movies-and-shows#movies-must-watch' },
      ],
    },
    {
      title: c.shows.title,
      links: [
        { label: c.shows.genres, to: '/movies-and-shows#shows-genres' },
        { label: c.shows.trending, to: '/movies-and-shows#shows-trending' },
        { label: c.shows.newRelease, to: '/movies-and-shows#shows-new-releases' },
        { label: c.shows.popular, to: '/movies-and-shows#shows-must-watch' },
      ],
    },
    {
      title: c.support.title,
      links: [{ label: c.support.contactUs, to: '/support' }],
    },
    {
      title: c.subscription.title,
      links: [
        { label: c.subscription.plans, to: '/subscriptions#plans' },
        { label: c.subscription.features, to: '/subscriptions#compare-plans' },
      ],
    },
  ];

  const socialLinks = [
    { label: 'Facebook', icon: '/assets/figma/icons/1899f.svg', href: '#facebook' },
    { label: 'Twitter', icon: '/assets/figma/icons/2a7f4.svg', href: '#twitter' },
    { label: 'LinkedIn', icon: '/assets/figma/icons/9d8a4.svg', href: '#linkedin' },
  ];

  return (
    <footer className="mt-[80px] md:mt-[120px] xl:mt-[150px] w-full bg-[#0f0f0f] pt-[50px] pb-[20px] md:pt-[80px] md:pb-[40px] xl:pt-[100px] xl:pb-[50px]">
      <div className="app-container flex flex-col gap-[50px] md:gap-[80px] xl:gap-[100px]">
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3 lg:grid-cols-6 xl:gap-[30px]">
          {footerColumns.map((col) => (
            <div key={col.title} className="flex flex-col gap-4 xl:gap-[24px]">
              <h3 className="text-[16px] md:text-[18px] xl:text-[20px] font-semibold leading-[1.5] text-white">
                {col.title}
              </h3>
              <ul className="flex flex-col gap-2 xl:gap-[14px]">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-[14px] md:text-[16px] xl:text-[18px] font-medium leading-[1.5] text-[#999999] transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="flex flex-col gap-4 xl:gap-[24px]">
            <h3 className="text-[16px] md:text-[18px] xl:text-[20px] font-semibold leading-[1.5] text-white">
              {c.connect.title}
            </h3>
            <div className="flex items-center gap-[10px] xl:gap-[14px]">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  onClick={(e) => e.preventDefault()}
                  className="flex items-center justify-center rounded-[8px] border border-[#262626] bg-[#1a1a1a] p-3 xl:p-[16px] transition-colors hover:border-[#444444]"
                >
                  <img
                    src={item.icon}
                    alt={item.label}
                    className="size-5 xl:size-[24px]"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5 xl:gap-[24px]">
          <div className="h-px w-full bg-[#262626]" />
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p className="text-[14px] xl:text-[18px] font-normal leading-[1.5] text-[#999999]">
              {t.footer.copyright}
            </p>
            <div className="flex flex-wrap items-center gap-4 xl:gap-[20px] text-[14px] xl:text-[18px] font-normal leading-[1.5] text-[#999999]">
              <Link to="/support" className="hover:text-white transition-colors">
                {t.footer.termsOfUse}
              </Link>
              <span className="h-5 w-px bg-[#262626]" aria-hidden />
              <Link to="/support" className="hover:text-white transition-colors">
                {t.footer.privacyPolicy}
              </Link>
              <span className="h-5 w-px bg-[#262626]" aria-hidden />
              <Link to="/support" className="hover:text-white transition-colors">
                {t.footer.cookiePolicy}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
