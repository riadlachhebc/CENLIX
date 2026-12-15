import React from "react";
import RichText from "./RichText";
import { BUSINESS } from "@/lib/businessFacts";
import { getSubscriptionPrice } from "@/lib/pricingData";

/**
 * Plain-language introduction under the homepage hero. It answers the
 * question behind searches such as "IPTV service in the USA": what you get,
 * where it plays, what it costs and how to try it. Facts come from
 * lib/businessFacts.ts and lib/pricingData.ts so they stay in step.
 */
export const HomeIntro: React.FC = () => {
  const fromPrice = getSubscriptionPrice(3, 1).priceFormatted;
  const paragraphs = [
    "**CENLIX is an IPTV service for viewers in the United States.** One subscription gives you live TV channels, movies and series, which you watch through an IPTV player app on devices you already own: an Amazon Fire TV Stick, an Android or Google TV, an Apple TV, a Samsung or LG smart TV, a phone or a computer.",
    `Plans last 3, 6 or 12 months, start at ${fromPrice} and cover 1 to 4 screens at the same time ([see all IPTV plans and prices](/pricing)). You pay once per plan, with no contract and no automatic renewal, and your login details arrive by email about ${BUSINESS.credentialDeliveryMinutes} minutes after your payment is confirmed.`,
    `Start with a [free ${BUSINESS.freeTrial.hours}-hour trial](/free-trial): it costs nothing and needs no payment details. Not sure your device works? [Check that your device is supported](/devices) first.`,
  ];

  return (
    <section aria-label="About CENLIX" className="px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20 bg-brand-bg">
      <div className="max-w-3xl mx-auto space-y-4 text-center text-base sm:text-lg text-brand-gray font-sans leading-relaxed">
        {paragraphs.map((text) => (
          <p key={text.slice(0, 24)}>
            <RichText text={text} />
          </p>
        ))}
      </div>
    </section>
  );
};

export default HomeIntro;
