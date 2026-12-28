/**
 * Business facts confirmed by the CENLIX owner (December 10, 2026).
 * Every customer-facing statement about delivery, trials, payment and support
 * should read from here, so a change is made once and stays consistent.
 * Do not add anything here that has not been confirmed.
 */
export const BUSINESS = {
  /** Mailbox on the production domain (lib/seo.ts SITE_HOST). Must exist before launch. */
  supportEmail: "support@cenlixiptv.com",

  /** Typical time from confirmed payment to credentials arriving by email. */
  credentialDeliveryMinutes: 5,

  freeTrial: {
    available: true,
    hours: 24,
    channel: "WhatsApp",
    /** What the trial login allows, as it reads in a sentence (confirmed by the owner, December 28, 2026). */
    covers: "one screen at a time",
  },

  /**
   * WhatsApp number for orders, trial requests and support, in international
   * format, digits only (confirmed by the owner, December 15, 2026: +212 763 569 826).
   * If emptied, trial requests and orders fall back to a pre-filled email to
   * supportEmail.
   */
  whatsappNumber: "212763569826",

  /** Plans are paid once per term and do not renew automatically. */
  renewal: "manual" as const,

  /**
   * Refunds are limited to these cases (confirmed: keep the existing policy).
   * Service failures must be reported, and remain unresolved by support,
   * within 72 hours of purchase.
   */
  refundCases: ["duplicate-charge", "unresolved-service-failure-72h"] as const,

  /**
   * Registered business name and US state, e.g. "CENLIX LLC (Wyoming)".
   * Empty for now (no company registered yet): the terms and privacy policy
   * then name the operator as "CENLIX". Fill this in once a company exists.
   */
  legalEntity: "",

  /**
   * Shows a "draft pending legal review" notice on the privacy policy, terms,
   * refund and cancellation pages. The owner published them without the notice
   * on December 16, 2026; they have not been reviewed by a lawyer.
   */
  showPolicyDraftNotice: false,

  /** Date the policy pages were last revised. */
  policiesUpdated: "December 16, 2026",

  connections: {
    /** What happens when more screens play than the plan allows. */
    overLimitBehavior: "oldest-stream-stops" as const,
    /** Customers can add connections mid-plan by contacting support and paying the difference. */
    upgradeMidPlan: "via-support" as const,
  },

  /** Written in sentence case so they read correctly mid-sentence. */
  paymentMethods: [
    "credit and debit cards",
    "PayPal",
    "Venmo",
    "Cash App",
    "cryptocurrency",
  ],
} as const;

/** wa.me link with an optional pre-filled message, or "" if no number is set. */
export function whatsappLink(message?: string): string {
  if (!BUSINESS.whatsappNumber) return "";
  const base = `https://wa.me/${BUSINESS.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Where "request your free trial" buttons should point right now. */
export function trialRequestHref(): string {
  const message = `Hi CENLIX, I'd like to request a free ${BUSINESS.freeTrial.hours}-hour trial.`;
  // Email fallback, not /contact: the contact form doesn't deliver messages yet.
  return (
    whatsappLink(message) ||
    `mailto:${BUSINESS.supportEmail}?subject=${encodeURIComponent("Free trial request")}&body=${encodeURIComponent(message)}`
  );
}

/** How an order is sent until online payment is connected. */
export function orderChannel(): "whatsapp" | "email" {
  return BUSINESS.whatsappNumber ? "whatsapp" : "email";
}

/** Link that opens WhatsApp (or the email app) with the order pre-filled. */
export function orderHref(subject: string, message: string): string {
  return (
    whatsappLink(message) ||
    `mailto:${BUSINESS.supportEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`
  );
}

/**
 * Who the policies are an agreement with: the registered company once
 * BUSINESS.legalEntity is set, otherwise the brand name.
 * e.g. 'CENLIX LLC (Wyoming) ("CENLIX", "we", "us")' or 'CENLIX ("we", "us")'.
 */
export function legalPartyClause(): string {
  return BUSINESS.legalEntity
    ? `${BUSINESS.legalEntity} ("CENLIX", "we", "us")`
    : `CENLIX ("we", "us")`;
}

/** "credit and debit cards, PayPal, Venmo, Cash App and cryptocurrency" */
export function paymentMethodsSentence(): string {
  const m: string[] = [...BUSINESS.paymentMethods];
  const last = m.pop()!;
  return m.length ? `${m.join(", ")} and ${last}` : last;
}

/** Capitalizes the first letter, for list items and sentence starts. */
export function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
