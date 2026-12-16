import { SERVICE_CATALOG } from "./pricingData";
import {
  BUSINESS,
  paymentMethodsSentence,
} from "./businessFacts";

export interface FaqItem {
  id: string;
  /** May contain Markdown-style links: [anchor](/path). Rendered by RichText. */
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
      "We offer three subscription durations: 3 Months, 6 Months, and 12 Months, and you can [try the service free for 24 hours](/free-trial) first. You can select between 1, 2, 3, or 4 simultaneous connections depending on how many devices you want to stream at the same time in your household. [See every price](/pricing#price-grid).",
  },
  {
    id: "free-trial",
    category: "SUBSCRIPTION",
    question: "IS THERE A FREE TRIAL?",
    answer:
      `Yes. You can request a free ${BUSINESS.freeTrial.hours}-hour trial on ${BUSINESS.freeTrial.channel} to test CENLIX on your own device, player app and internet connection before you pay. [See how the free trial works](/free-trial), and use our [buyer's checklist](/blog/how-to-choose-an-iptv-subscription-us) to know what to test.`,
  },
  {
    id: "how-to-purchase",
    category: "BILLING",
    question: "HOW DO I PURCHASE A SUBSCRIPTION?",
    answer:
      `On the [Pricing page](/pricing), choose your plan length (3, 6, or 12 months) and the number of simultaneous connections (1 to 4), then select Order on WhatsApp. WhatsApp opens with your plan and price already written; add your device and how you'd like to pay, send it, and our team replies with payment instructions. Your login details are emailed to you, typically within ${BUSINESS.credentialDeliveryMinutes} minutes of payment confirmation.`,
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
      "CENLIX subscriptions work across popular streaming devices including Amazon Fire TV Sticks, Android TV, Google TV, Apple TV, compatible Samsung and LG Smart TVs, iOS and Android mobile devices, and Windows and Mac computers. [See setup steps for each device](/devices).",
  },
  {
    id: "separate-player-app",
    category: "DEVICES",
    question: "DO I NEED A SEPARATE IPTV PLAYER APPLICATION?",
    answer:
      "Yes. Because CENLIX is an IPTV subscription service rather than software, you access your service through a compatible IPTV playback application (such as TiviMate, IPTV Smarters, XCIPTV, or similar player apps) installed on your streaming device. See [the best IPTV player apps for each device](/blog/best-iptv-player-apps). Our [device setup guides](/devices) show you how to configure these applications, starting with the [Fire TV setup guide](/blog/iptv-on-fire-tv-compatible-playback-apps).",
  },
  {
    id: "simultaneous-devices",
    category: "SUBSCRIPTION",
    question: "HOW MANY DEVICES CAN I USE SIMULTANEOUSLY?",
    answer:
      "You can select 1, 2, 3, or 4 simultaneous connections when ordering your subscription. Simultaneous connections determine how many devices can stream at the exact same time. You can configure multiple devices with your credentials, but simultaneous playback is limited to your selected connection plan: if one more screen starts playing, the oldest stream stops. [How many connections do you need?](/blog/simultaneous-connections-explained)",
  },
  {
    id: "customer-support",
    category: "ACTIVATION",
    question: "HOW CAN I CONTACT CUSTOMER SUPPORT?",
    answer:
      `Our customer support team can assist with subscription inquiries, activation instructions, and supported device setup through our [Contact page](/contact) or by emailing ${BUSINESS.supportEmail}.`,
  },
  {
    id: "renewals-and-cancellations",
    category: "BILLING",
    question: "HOW DO RENEWALS AND CANCELLATIONS WORK?",
    answer:
      "Plans don't renew automatically. You pay once for the term you choose (3, 6, or 12 months), and your plan simply ends when the term is over, so there's nothing to cancel and no fees. To keep watching, place a new order before your plan ends. See the [cancellation policy](/cancellation-policy) and [refund policy](/refund-policy) for the full terms.",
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
        `Your login details and setup instructions are emailed to the address you gave with your order, typically within ${BUSINESS.credentialDeliveryMinutes} minutes of payment confirmation. If nothing has arrived after that, check your spam folder, then [contact support](/contact) with the email address you ordered with.`,
    },
    {
      id: "setup-assistance",
      category: "ACTIVATION",
      question: "WHAT IF I NEED HELP ENTERING MY CREDENTIALS?",
      answer:
        "Start with the [setup steps for your device](/devices). If you're still stuck, [contact support](/contact) and tell us your device, your player app and what you see on screen.",
    },
    {
      id: "channel-not-working",
      category: "ACTIVATION",
      question: "WHAT IF A CHANNEL OR THE PROGRAM GUIDE ISN'T WORKING?",
      answer:
        "First restart your player app and refresh your playlist and program guide (EPG) from its settings. If one channel still won't play, [contact support](/contact) with the channel name, your device, your player app and the time it happened, so we can check it. For other problems, see the [IPTV troubleshooting guide](/blog/iptv-troubleshooting).",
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
        "Yes. We support standard Xtream Codes API credentials (Server URL, Username, and Password) as well as M3U playlist URLs for maximum player compatibility. [Which one should you use?](/blog/m3u-vs-xtream-codes)",
    },
    {
      id: "internet-speed",
      category: "DEVICES",
      question: "WHAT INTERNET SPEED DO I NEED?",
      answer:
        "It depends on picture quality and how many screens play at once: each stream needs its own bandwidth. A wired or 5GHz Wi-Fi connection also helps more than many people expect ([how to improve your home Wi-Fi](/blog/improving-home-internet-connection-for-streaming)). [Work out the speed you need with our calculator](/tools/iptv-speed-calculator).",
    },
  ],
  BILLING: [
    ...homeFaqs.filter((f) => f.category === "BILLING"),
    {
      id: "payment-methods-faq",
      category: "BILLING",
      question: "WHAT PAYMENT OPTIONS DO YOU ACCEPT?",
      answer:
        `We accept ${paymentMethodsSentence()}. All prices are in US dollars.`,
    },
    {
      id: "add-connections",
      category: "BILLING",
      question: "CAN I ADD CONNECTIONS PARTWAY THROUGH MY PLAN?",
      answer:
        "Yes. [Contact support](/contact) and we'll upgrade your plan to more simultaneous connections; you pay the difference.",
    },
    {
      id: "contract-commitment",
      category: "BILLING",
      question: "ARE THERE LONG-TERM CONTRACTS OR HIDDEN FEES?",
      answer:
        "No. You pay only for the subscription duration you choose (3, 6, or 12 months) with no hidden equipment fees or surprise charges.",
    },
  ],
};
