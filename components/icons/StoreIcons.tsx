type StoreIconProps = {
  className?: string;
  size?: number;
  detailed?: boolean;
};

export function AppleIcon({ className, size = 20 }: StoreIconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.5 1.5c.1 1-.3 2-1 2.8-.7.8-1.8 1.4-2.8 1.3-.1-1 .4-2 1-2.7.7-.8 1.9-1.4 2.8-1.4zM19 17.4c-.5 1.1-.7 1.6-1.3 2.6-.9 1.4-2.2 3.1-3.8 3.1-1.4 0-1.8-.9-3.7-.9s-2.3.9-3.7.9c-1.6 0-2.8-1.6-3.7-2.9C-.5 16.4-.8 11 1.4 8.3c1-1.3 2.6-2.1 4.1-2.1 1.5 0 2.5.9 3.8.9 1.2 0 2-.9 3.8-.9 1.3 0 2.7.7 3.7 1.9-3.3 1.8-2.7 6.5.4 7.7z" />
    </svg>
  );
}

export function GooglePlayIcon({ className, size, detailed = false }: StoreIconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 2.5v19l11-9.5L3 2.5z" fill="#ff9e3a" />
      <path d={detailed ? "M14 12L3 21.5c.4.3 1 .3 1.7-.1L17 14.2 14 12z" : "M14 12L3 21.5l13-7.3L14 12z"} fill="#0092ff" />
      <path d={detailed ? "M14 12l3-2.2L4.7 2.6C4 2.2 3.4 2.2 3 2.5L14 12z" : "M14 12l3-2.2L4.7 2.6 14 12z"} fill="#33adff" />
      <path d="M17 9.8L20.6 12c.9.5.9 1.5 0 2L17 14.2 14 12l3-2.2z" fill="#0075d4" />
    </svg>
  );
}
