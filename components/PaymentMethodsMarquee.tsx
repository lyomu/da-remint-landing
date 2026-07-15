type PaymentMethod = {
  label: string;
  icon?: "bank" | "mobile" | "card" | "pickup";
  flag?: string;
};

const paymentMethods: PaymentMethod[] = [
  { label: "Bank transfers", icon: "bank" },
  { label: "Mobile money", icon: "mobile" },
  { label: "Card & wallets", icon: "card" },
  { label: "Agent pickup", icon: "pickup" },
  { label: "Naira", flag: "/assets/Nigeria.png" },
  { label: "M-Pesa", flag: "/assets/Kenya.png" },
  { label: "Cedi", flag: "/assets/Ghana.png" }
];

export function PaymentMethodsMarquee() {
  return (
    <section className="border-y border-ink/[0.06] bg-brand-50/40">
      <div className="mx-auto max-w-7xl px-5 py-8">
        <p className="text-center text-sm font-medium text-ink/40">One wallet. Every way to pay and get paid.</p>
        <div className="mt-5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
          <div className="flex w-max items-center gap-12 font-semibold text-ink/50 marquee">
            {[...paymentMethods, ...paymentMethods].map((method, index) => (
              <span key={`${method.label}-${index}`} className="flex items-center gap-2.5 whitespace-nowrap">
                {method.flag ? (
                  <img
                    src={method.flag}
                    alt=""
                    width="24"
                    height="18"
                    className="h-[18px] w-6 shrink-0 rounded-sm object-cover ring-1 ring-ink/10"
                    loading="lazy"
                  />
                ) : (
                  <PaymentIcon type={method.icon!} />
                )}
                {method.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PaymentIcon({ type }: { type: NonNullable<PaymentMethod["icon"]> }) {
  const commonProps = {
    className: "h-5 w-5 shrink-0 text-brand-600/75",
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": true
  } as const;

  if (type === "bank") {
    return (
      <svg {...commonProps}>
        <path d="M3 9h18M5 9v9m4-9v9m6-9v9m4-9v9M3 18h18M2 21h20M12 3l9 4H3l9-4z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (type === "mobile") {
    return (
      <svg {...commonProps}>
        <rect x="6" y="2.5" width="12" height="19" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M10 5h4M10.5 18.5h3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M9.5 12.5c1.4-1.4 3.6-1.4 5 0M11 14c.6-.6 1.4-.6 2 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === "card") {
    return (
      <svg {...commonProps}>
        <rect x="2.5" y="5" width="19" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M3 9h18M6 15h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg {...commonProps}>
      <path d="M12 21s6-5.2 6-11a6 6 0 1 0-12 0c0 5.8 6 11 6 11z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}
