import { SERVICE_CATALOG } from "./pricingData";

export interface FaqItem {
  id: string;
  category: "SUBSCRIPTION" | "ACTIVATION" | "DEVICES" | "BILLING";
  question: string;
  answer: string;
}

export const homeFaqs: FaqItem[] = [
  {
    id: "what-is-cenlix",
    category: "SUBSCRIPTION",
    question: "WHAT IS CENLIX?",
    answer:
      `CENLIX is an IPTV subscription service providing customers in the United States with access to ${SERVICE_CATALOG.liveChannels} international live television channels, ${SERVICE_CATALOG.movies} movies, and ${SERVICE_CATALOG.series} TV series. We sell the subscription service directly to viewers, allowing you to access authorized video feeds on your compatible devices.`,
  },
  {
    id: "what-is-included",
    category: "SUBSCRIPTION",
    question: "WHAT IS INCLUDED IN A CENLIX SUBSCRIPTION?",
    answer:
      `A CENLIX subscription includes access credentials for ${SERVICE_CATALOG.liveChannels} international live TV channels, ${SERVICE_CATALOG.movies} on-demand movies, and ${SERVICE_CATALOG.series} TV series. You also receive access to our Electronic Program Guide (EPG) feed and customer assistance for device setup.`,
  },
  {
    id: "plans-available",
    category: "SUBSCRIPTION",
    question: "WHICH SUBSCRIPTION DURATIONS & CONNECTIONS ARE AVAILABLE?",
    answer:
      "We offer four subscription durations: 1 Month, 3 Months, 6 Months, and 12 Months. You can select between 1, 2, 3, or 4 simultaneous connections depending on how many devices you want to stream at the same time in your household.",
  },
  {
    id: "how-to-purchase",
    category: "BILLING",
    question: "HOW DO I PURCHASE A SUBSCRIPTION?",
    answer:
      "Use our interactive Subscription Calculator on the Pricing page to choose your preferred duration (1, 3, 6, or 12 months) and simultaneous connections (1 to 4). Click Continue to Checkout, enter your contact information, and submit your order request. Once your order is processed, your activation details are dispatched to your email.",
  },
  {
    id: "activation-process",
    category: "ACTIVATION",
    question: "HOW DOES SUBSCRIPTION ACTIVATION WORK?",
    answer:
      "Following your purchase, you receive an activation email containing your personal subscription credentials (Xtream Codes login details and M3U playlist URL) along with step-by-step setup instructions for your specific streaming hardware.",
  },
  {
    id: "compatible-devices",
    category: "DEVICES",
    question: "WHICH DEVICES ARE COMPATIBLE?",
    answer:
      "CENLIX subscriptions work across popular streaming devices including Amazon Fire TV Sticks, Android TV, Google TV, Apple TV, compatible Samsung and LG Smart TVs, iOS and Android mobile devices, and Windows and Mac computers.",
  },
  {
    id: "separate-player-app",
    category: "DEVICES",
    question: "DO I NEED A SEPARATE IPTV PLAYER APPLICATION?",
    answer:
      "Yes. Because CENLIX is an IPTV subscription service rather than software, you access your service through a compatible IPTV playback application (such as TiviMate, IPTV Smarters, XCIPTV, or similar player apps) installed on your streaming device. Our setup guides show you how to configure these applications.",
  },
  {
    id: "simultaneous-devices",
    category: "SUBSCRIPTION",
    question: "HOW MANY DEVICES CAN I USE SIMULTANEOUSLY?",
    answer:
      "You can select 1, 2, 3, or 4 simultaneous connections when ordering your subscription. Simultaneous connections determine how many devices can stream at the exact same time. You can configure multiple devices with your credentials, but simultaneous playback is limited to your selected connection plan.",
  },
  {
    id: "customer-support",
    category: "ACTIVATION",
    question: "HOW CAN I CONTACT CUSTOMER SUPPORT?",
    answer:
      "Our customer support team can assist with subscription inquiries, activation instructions, and supported device setup through our Contact page or by emailing support@cenlix.com.",
  },
  {
    id: "renewals-and-cancellations",
    category: "BILLING",
    question: "HOW DO RENEWALS AND CANCELLATIONS WORK?",
    answer:
      "You have full control over your subscription. Subscriptions can be renewed at the end of each term (1, 3, 6, or 12 months), and you can cancel anytime without hidden fees or exit penalties.",
  },
  {
    id: "us-availability",
    category: "SUBSCRIPTION",
    question: "IS CENLIX AVAILABLE IN THE UNITED STATES?",
    answer:
      "Yes. CENLIX is designed specifically for customers residing in the United States, with optimized stream routing to ensure smooth television viewing.",
  },
];

export const allCategorizedFaqs: Record<string, FaqItem[]> = {
  SUBSCRIPTION: homeFaqs.filter((f) => f.category === "SUBSCRIPTION"),
  ACTIVATION: [
    ...homeFaqs.filter((f) => f.category === "ACTIVATION"),
    {
      id: "activation-timeframe",
      category: "ACTIVATION",
      question: "HOW LONG DOES ACTIVATION TAKE AFTER ORDERING?",
      answer:
        "After your order is confirmed, your account credentials and setup instructions are prepared and emailed to the address provided during checkout.",
    },
    {
      id: "setup-assistance",
      category: "ACTIVATION",
      question: "WHAT IF I NEED HELP ENTERING MY CREDENTIALS?",
      answer:
        "We provide detailed setup documentation for all major playback players. If you need additional assistance, our support team is available to guide you through the setup process.",
    },
  ],
  DEVICES: [
    ...homeFaqs.filter((f) => f.category === "DEVICES"),
    {
      id: "mag-boxes",
      category: "DEVICES",
      question: "ARE FORMULER OR MAG BOXES SUPPORTED?",
      answer:
        "Yes. Dedicated IPTV boxes such as Formuler (using MyTVOnline) or MAG set-top boxes can be configured using standard portal URLs or MAC address activation where supported.",
    },
    {
      id: "m3u-support",
      category: "DEVICES",
      question: "DOES CENLIX PROVIDE M3U PLAYLISTS AND XTREAM CODES?",
      answer:
        "Yes. We support standard Xtream Codes API credentials (Server URL, Username, and Password) as well as M3U playlist URLs for maximum player compatibility.",
    },
  ],
  BILLING: [
    ...homeFaqs.filter((f) => f.category === "BILLING"),
    {
      id: "payment-methods-faq",
      category: "BILLING",
      question: "WHAT PAYMENT OPTIONS DO YOU ACCEPT?",
      answer:
        "We accept major credit and debit cards, as well as secure digital payment options specified on our checkout page.",
    },
    {
      id: "contract-commitment",
      category: "BILLING",
      question: "ARE THERE LONG-TERM CONTRACTS OR HIDDEN FEES?",
      answer:
        "No. You pay only for the subscription duration you choose (1, 3, 6, or 12 months) with no hidden equipment fees or surprise charges.",
    },
  ],
};
