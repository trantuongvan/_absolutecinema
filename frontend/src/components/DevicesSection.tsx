import type { DeviceFeature } from '@shared/types';
import { useI18n } from '@/i18n/LanguageContext';

interface DevicesSectionProps {
  devices: DeviceFeature[];
}

export function DevicesSection({ devices }: DevicesSectionProps) {
  const { t } = useI18n();

  return (
    <section id="devices" className="app-container mt-[80px] md:mt-[120px] xl:mt-[150px]">
      <div className="flex flex-col gap-[40px] md:gap-[60px] xl:gap-[80px]">
        <div className="flex flex-col gap-[10px] xl:gap-[14px] max-w-[1296px]">
          <h2 className="text-[24px] md:text-[32px] xl:text-[38px] font-bold leading-[1.5] text-white">
            {t.devices.title}
          </h2>
          <p className="text-[14px] md:text-[16px] xl:text-[18px] font-normal leading-[1.5] text-[#999999]">
            {t.devices.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[20px] md:grid-cols-2 lg:grid-cols-3 xl:gap-[30px]">
          {devices.map((device) => {
            const copy = t.devices.items[device.id] ?? device;
            return (
              <article
                key={device.id}
                className="device-card-bg flex flex-col gap-[20px] md:gap-[24px] xl:gap-[30px] rounded-[12px] border border-[#262626] p-[24px] md:p-[36px] xl:p-[50px]"
              >
                <div className="flex items-center gap-[12px] xl:gap-[16px]">
                  <div className="flex items-center justify-center rounded-[12px] border border-[#1f1f1f] bg-[#141414] p-[12px] xl:p-[16px] shrink-0">
                    <img
                      src={device.iconPath}
                      alt={copy.title}
                      className="size-[28px] md:size-[32px] xl:size-[40px] object-contain"
                    />
                  </div>
                  <h3 className="text-[18px] md:text-[20px] xl:text-[24px] font-semibold leading-[1.5] text-white">
                    {copy.title}
                  </h3>
                </div>

                <p className="text-[14px] md:text-[16px] xl:text-[18px] font-normal leading-[1.5] text-[#999999]">
                  {copy.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
