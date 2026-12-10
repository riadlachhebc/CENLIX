/**
 * Business facts confirmed by the CENLIX owner (December 10, 2026).
 * Every customer-facing statement about delivery, trials, payment and support
 * should read from here, so a change is made once and stays consistent.
 * Do not add anything here that has not been confirmed.
 */
export const BUSINESS = {
  supportEmail: "support@cenlix.com",

  /** Typical time from confirmed payment to credentials arriving by email. */
  credentialDeliveryMinutes: 5,

  freeTrial: {
    available: true,
    hours: 24,
    channel: "WhatsApp",
  },

  /**
   * TODO(owner): add the WhatsApp link, e.g. "https://wa.me/15551234567".
   * While empty, trial buttons send visitors to the Contact page instead.
   */
  whatsappUrl: "",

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

/** Where "request your free trial" buttons should point right now. */
export function trialRequestHref(): string {
  return BUSINESS.whatsappUrl || "/contact";
}

export function trialRequestLabel(): string {
  return BUSINESS.whatsappUrl
    ? `Request your free ${BUSINESS.freeTrial.hours}-hour trial on ${BUSINESS.freeTrial.channel}`
    : `Request your free ${BUSINESS.freeTrial.hours}-hour trial`;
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
