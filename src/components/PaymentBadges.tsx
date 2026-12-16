interface PaymentBadgesProps {
  ariaLabel: string;
}

/**
 * Crisp inline vector payment card badges (Visa, Mastercard, Amex, Apple Pay, Shop Pay, PayPal)
 * styled after flagship DTC checkout footers.
 */
export function PaymentBadges({ ariaLabel }: PaymentBadgesProps) {
  const cardBase =
    'inline-flex h-7 w-12 items-center justify-center rounded-md border border-black/12 dark:border-white/15 shadow-[0_1px_2px_rgba(0,0,0,0.06)] overflow-hidden';

  return (
    <div className="flex flex-wrap items-center gap-2" aria-label={ariaLabel}>
      {/* Visa */}
      <span className={`${cardBase} bg-white`} title="Visa" aria-label="Visa">
        <svg viewBox="0 0 48 28" className="h-5 w-10" aria-hidden="true">
          <text
            x="24"
            y="19"
            textAnchor="middle"
            fill="#1A1F71"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="14.5"
            fontWeight="900"
            fontStyle="italic"
            letterSpacing="-0.5"
          >
            VISA
          </text>
          <rect x="6" y="4.5" width="7" height="2" rx="1" fill="#F7B600" />
        </svg>
      </span>

      {/* Mastercard */}
      <span className={`${cardBase} bg-white`} title="Mastercard" aria-label="Mastercard">
        <svg viewBox="0 0 48 28" className="h-5 w-10" aria-hidden="true">
          <circle cx="19" cy="14" r="8.5" fill="#EB001B" />
          <circle cx="29" cy="14" r="8.5" fill="#F79E1B" />
          <path
            d="M24 7.35a8.5 8.5 0 0 1 0 13.3 8.5 8.5 0 0 1 0-13.3Z"
            fill="#FF5F00"
          />
        </svg>
      </span>

      {/* American Express */}
      <span className={`${cardBase} bg-[#006FCF]`} title="American Express" aria-label="Amex">
        <svg viewBox="0 0 48 28" className="h-5 w-10" aria-hidden="true">
          <text
            x="24"
            y="18.2"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="11"
            fontWeight="900"
            letterSpacing="0.3"
          >
            AMEX
          </text>
        </svg>
      </span>

      {/* Apple Pay */}
      <span className={`${cardBase} bg-white`} title="Apple Pay" aria-label="Apple Pay">
        <svg viewBox="0 0 48 28" className="h-5 w-10" aria-hidden="true">
          <path
            d="M14.3 9.7c.5-.6.8-1.4.7-2.2-.7 0-1.6.5-2.1 1.1-.4.5-.8 1.3-.7 2.1.8.1 1.6-.4 2.1-1Zm.7 1.2c-1.2-.1-2.2.7-2.8.7-.6 0-1.5-.6-2.4-.6-1.2 0-2.4.7-3 1.8-1.3 2.2-.3 5.5.9 7.3.6.9 1.3 1.9 2.3 1.8.9 0 1.3-.6 2.4-.6 1.1 0 1.4.6 2.4.6 1 0 1.6-.9 2.2-1.8.7-1 1-2 1-2.1 0 0-1.9-.7-1.9-2.9 0-1.8 1.5-2.7 1.5-2.7-.8-1.2-2.1-1.3-2.6-1.5Z"
            fill="#111318"
          />
          <text
            x="32"
            y="18.5"
            textAnchor="middle"
            fill="#111318"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="11.5"
            fontWeight="700"
            letterSpacing="-0.3"
          >
            Pay
          </text>
        </svg>
      </span>

      {/* Shop Pay */}
      <span className={`${cardBase} bg-[#5A31F4]`} title="Shop Pay" aria-label="Shop Pay">
        <svg viewBox="0 0 48 28" className="h-5 w-10" aria-hidden="true">
          <text
            x="16.5"
            y="17.8"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="10.2"
            fontWeight="800"
            letterSpacing="-0.3"
          >
            shop
          </text>
          <rect x="29.5" y="8.8" width="14.5" height="10.8" rx="2.5" fill="#FFFFFF" />
          <text
            x="36.8"
            y="16.8"
            textAnchor="middle"
            fill="#5A31F4"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="7.4"
            fontWeight="800"
          >
            Pay
          </text>
        </svg>
      </span>

      {/* PayPal */}
      <span className={`${cardBase} bg-white`} title="PayPal" aria-label="PayPal">
        <svg viewBox="0 0 48 28" className="h-5 w-10" aria-hidden="true">
          <path
            d="M11.6 7.5h4.3c2.3 0 3.7 1.1 3.3 3.3-.4 2.4-2.1 3.6-4.5 3.6h-1.4l-.8 4.4H9.9l1.7-11.3Z"
            fill="#003087"
          />
          <path
            d="M14.2 10.6h3.6c1.9 0 3 .9 2.7 2.8-.3 2-1.7 3-3.7 3h-1.2l-.7 3.8h-2.2l1.5-9.6Z"
            fill="#0079C1"
          />
          <text
            x="33"
            y="17.5"
            textAnchor="middle"
            fill="#003087"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="8.8"
            fontWeight="800"
            letterSpacing="-0.3"
          >
            PayPal
          </text>
        </svg>
      </span>
    </div>
  );
}
