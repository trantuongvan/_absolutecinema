import { useState } from 'react';
import { FaqSection } from '@/components/FaqSection';
import { useAsyncData } from '@/hooks/useAsyncData';
import { useI18n } from '@/i18n/LanguageContext';
import { supportApi } from '@/services/api/support.api';
import { COUNTRY_DIAL_OPTIONS } from '@/services/mock/support.mock';

export function SupportPage() {
  const { t } = useI18n();
  const faqData = useAsyncData(() => supportApi.getFaqs(), []);
  const mosaicData = useAsyncData(() => supportApi.getSupportMosaic(), []);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState(COUNTRY_DIAL_OPTIONS[0].code);
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [message, setMessage] = useState('');
  const [acceptedPolicy, setAcceptedPolicy] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const selectedCountry =
    COUNTRY_DIAL_OPTIONS.find((c) => c.code === countryCode) ??
    COUNTRY_DIAL_OPTIONS[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptedPolicy) {
      setStatusMessage({
        type: 'error',
        text: t.support.policyError,
      });
      return;
    }
    setSubmitting(true);
    setStatusMessage(null);
    try {
      await supportApi.submitTicket({
        firstName,
        lastName,
        email,
        countryCode,
        phoneNumber,
        message,
        acceptedPolicy,
      });
      setStatusMessage({
        type: 'success',
        text: t.support.submitSuccess(firstName, email),
      });
      setFirstName('');
      setLastName('');
      setEmail('');
      setPhoneNumber('');
      setMessage('');
      setAcceptedPolicy(false);
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : t.support.submitError,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const mosaicRows: string[][] = [];
  const images = mosaicData.data ?? [];
  for (let i = 0; i < images.length; i += 4) {
    mosaicRows.push(images.slice(i, i + 4));
  }

  return (
    <div>
      <section className="app-container mt-8 md:mt-12 xl:mt-[100px]">
        <div className="flex flex-col gap-[50px] lg:flex-row lg:items-stretch xl:gap-[80px]">
          {/* Left Column: Welcome Copy & Poster Mosaic */}
          <div className="flex flex-col gap-[30px] xl:gap-[50px] lg:w-[420px] xl:w-[533px] shrink-0">
            <div className="flex flex-col gap-[10px] xl:gap-[14px]">
              <h1 className="text-[28px] md:text-[38px] xl:text-[48px] font-bold leading-[1.5] text-white">
                {t.support.title}
              </h1>
              <p className="text-[14px] md:text-[16px] xl:text-[18px] font-normal leading-[1.5] text-[#999999]">
                {t.support.subtitle}
              </p>
            </div>

            <div className="relative h-[344px] md:h-[420px] lg:flex-1 overflow-hidden rounded-[6px] border-[6px] border-[#262626] bg-[#0f0f0f]">
              <div className="absolute -inset-6 flex flex-col gap-[20px]">
                {mosaicRows.map((row, rIdx) => (
                  <div key={rIdx} className="flex flex-1 min-h-0 gap-[20px]">
                    {row.map((src, cIdx) => (
                      <div
                        key={cIdx}
                        className="flex-1 overflow-hidden rounded-[12px]"
                      >
                        <img
                          src={src}
                          alt=""
                          loading="lazy"
                          className="size-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Support Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-1 flex-col gap-[24px] md:gap-[36px] xl:gap-[50px] rounded-[12px] border border-[#262626] bg-[#0f0f0f] p-[24px] md:p-[40px] xl:p-[50px]"
          >
            <div className="grid grid-cols-1 gap-[24px] md:grid-cols-2 xl:gap-[50px]">
              <label className="flex flex-col gap-[12px] xl:gap-[16px]">
                <span className="text-[16px] xl:text-[18px] font-semibold leading-[1.5] text-white">
                  {t.support.firstName}
                </span>
                <input
                  required
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder={t.support.firstNamePlaceholder}
                  className="rounded-[8px] border border-[#262626] bg-[#141414] p-[16px] xl:p-[20px] text-[14px] xl:text-[18px] text-white placeholder:text-[#999999] focus:border-[#e50000] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-[12px] xl:gap-[16px]">
                <span className="text-[16px] xl:text-[18px] font-semibold leading-[1.5] text-white">
                  {t.support.lastName}
                </span>
                <input
                  required
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder={t.support.lastNamePlaceholder}
                  className="rounded-[8px] border border-[#262626] bg-[#141414] p-[16px] xl:p-[20px] text-[14px] xl:text-[18px] text-white placeholder:text-[#999999] focus:border-[#e50000] focus:outline-none"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-[24px] md:grid-cols-2 xl:gap-[50px]">
              <label className="flex flex-col gap-[12px] xl:gap-[16px]">
                <span className="text-[16px] xl:text-[18px] font-semibold leading-[1.5] text-white">
                  {t.support.email}
                </span>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.support.emailPlaceholder}
                  className="rounded-[8px] border border-[#262626] bg-[#141414] p-[16px] xl:p-[20px] text-[14px] xl:text-[18px] text-white placeholder:text-[#999999] focus:border-[#e50000] focus:outline-none"
                />
              </label>

              <div className="flex flex-col gap-[12px] xl:gap-[16px]">
                <span className="text-[16px] xl:text-[18px] font-semibold leading-[1.5] text-white">
                  {t.support.phoneNumber}
                </span>
                <div className="flex items-stretch gap-[12px] xl:gap-[16px]">
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setCountryDropdownOpen((prev) => !prev)}
                      aria-label={t.support.selectCountryCode}
                      className="flex h-full items-center gap-[6px] rounded-[8px] border border-[#262626] bg-[#141414] px-[12px] hover:border-[#404040]"
                    >
                      {selectedCountry.code === 'IN' ? (
                        <div className="relative h-[26px] w-[40px] overflow-hidden rounded-[2px]">
                          <img
                            src="/assets/figma/images/3822f.png"
                            alt="India"
                            className="absolute inset-0 size-full object-cover"
                          />
                          <img
                            src="/assets/figma/images/d9fa5.png"
                            alt=""
                            className="absolute inset-0 size-full object-cover"
                          />
                        </div>
                      ) : (
                        <span className="flex h-[26px] w-[40px] items-center justify-center rounded-[2px] bg-[#1f1f1f] text-[14px] font-semibold text-white">
                          {selectedCountry.code}
                        </span>
                      )}
                      <img
                        src="/assets/figma/icons/82044.svg"
                        alt=""
                        className="size-5 xl:size-[24px]"
                      />
                    </button>

                    {countryDropdownOpen && (
                      <div className="absolute left-0 top-full mt-2 z-30 w-48 rounded-[8px] border border-[#262626] bg-[#141414] p-1.5 shadow-xl">
                        {COUNTRY_DIAL_OPTIONS.map((opt) => (
                          <button
                            key={opt.code}
                            type="button"
                            onClick={() => {
                              setCountryCode(opt.code);
                              setCountryDropdownOpen(false);
                            }}
                            className="flex w-full items-center justify-between rounded-[6px] px-3 py-2 text-[14px] text-[#bfbfbf] hover:bg-[#1f1f1f] hover:text-white"
                          >
                            <span>
                              {opt.flagLabel} {opt.name}
                            </span>
                            <span className="text-[#999999]">{opt.dial}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <input
                    required
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder={t.support.phonePlaceholder}
                    className="flex-1 min-w-0 rounded-[8px] border border-[#262626] bg-[#141414] p-[16px] xl:p-[20px] text-[14px] xl:text-[18px] text-white placeholder:text-[#999999] focus:border-[#e50000] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <label className="flex flex-col gap-[12px] xl:gap-[16px]">
              <span className="text-[16px] xl:text-[18px] font-semibold leading-[1.5] text-white">
                {t.support.message}
              </span>
              <textarea
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.support.messagePlaceholder}
                className="h-[140px] xl:h-[163px] resize-none rounded-[8px] border border-[#262626] bg-[#141414] p-[16px] xl:p-[20px] text-[14px] xl:text-[18px] text-white placeholder:text-[#999999] focus:border-[#e50000] focus:outline-none"
              />
            </label>

            {statusMessage && (
              <div
                className={`rounded-[8px] border px-4 py-3 text-[15px] ${
                  statusMessage.type === 'success'
                    ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
                    : 'border-[#e50000]/50 bg-[#e50000]/10 text-red-200'
                }`}
              >
                {statusMessage.text}
              </div>
            )}

            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between xl:gap-[70px]">
              <label className="flex items-center gap-[10px] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={acceptedPolicy}
                  onChange={(e) => setAcceptedPolicy(e.target.checked)}
                  className="size-[24px] xl:size-[28px] rounded-[4px] border border-[#262626] bg-[#0f0f0f] accent-[#e50000]"
                />
                <span className="text-[14px] xl:text-[18px] font-normal leading-[1.5] text-[#999999]">
                  {t.support.agreeTerms}
                </span>
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="rounded-[8px] bg-[#e50000] px-[24px] py-[14px] xl:py-[18px] text-[14px] xl:text-[18px] font-semibold leading-[1.5] text-white whitespace-nowrap transition-colors hover:bg-[#cc0000] shrink-0"
              >
                {submitting ? t.support.sending : t.support.sendMessage}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* FAQ Section */}
      {faqData.data && <FaqSection items={faqData.data} />}
    </div>
  );
}
