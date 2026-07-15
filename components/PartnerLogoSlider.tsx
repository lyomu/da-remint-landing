import { partnerLogos } from "@/lib/partners";

type PartnerLogoSliderProps = {
  compact?: boolean;
  className?: string;
};

export function PartnerLogoSlider({ compact = false, className = "" }: PartnerLogoSliderProps) {
  return (
    <div className={`overflow-hidden py-8 [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)] ${className}`}>
      <div className="flex w-max items-center gap-16 partners-marquee">
        {[...partnerLogos, ...partnerLogos].map((partner, index) => {
          const isDuplicate = index >= partnerLogos.length;

          return (
            <img
              key={`${partner.alt}-${index}`}
              src={partner.src}
              alt={isDuplicate ? "" : partner.alt}
              aria-hidden={isDuplicate ? true : undefined}
              className={`w-auto shrink-0 object-contain grayscale transition duration-300 hover:grayscale-0 ${compact ? "max-h-9" : "max-h-10"}`}
              loading="lazy"
            />
          );
        })}
      </div>
    </div>
  );
}
