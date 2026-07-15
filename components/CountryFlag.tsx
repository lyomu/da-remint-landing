type CountryFlagProps = {
  flagCode?: string;
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
  className?: string;
};

export function CountryFlag({ flagCode, src, alt = "", width = 24, height = 18, className = "h-[18px] w-6 shrink-0 rounded-sm object-cover ring-1 ring-ink/10" }: CountryFlagProps) {
  return (
    <img
      src={src ?? `https://flagcdn.com/${flagCode}.svg`}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      className={className}
    />
  );
}
