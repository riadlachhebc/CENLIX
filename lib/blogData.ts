import { BUSINESS, paymentMethodsSentence, trialRequestHref } from "./businessFacts";
import { getSubscriptionPrice } from "./pricingData";

/**
 * Text fields (intro, body, list, steps, callout, conclusion, table cells)
 * may contain Markdown-style links, [anchor](/path), and **bold**.
 * They are rendered by components/RichText.
 */
export interface BlogSection {
  heading: string;
  body: string[];
  list?: string[];
  steps?: string[];
  code?: { label: string; text: string };
  table?: { caption: string; headers: string[]; rows: string[][]; note?: string };
  callout?: {
    type: "tip" | "important" | "note";
    text: string;
  };
}

export interface BlogPost {
  slug: string;
  metaTitle?: string;
  metaDescription?: string;
  title: string;
  excerpt: string;
  category: "SUBSCRIPTIONS" | "GUIDES" | "DEVICES" | "STREAMING TIPS";
  publishedAt: string;
  updatedAt: string;
  publishedAtISO: string;
  updatedAtISO: string;
  /** Calculated from the word count; see estimateReadTime below. */
  readTime: string;
  theme: "purple" | "green" | "orange" | "gold";
  content: {
    intro: string;
    sections: BlogSection[];
    conclusion: string;
  };
  /** External sources the article relies on for facts and figures. */
  sources?: { label: string; url: string }[];
}

const trial = `free ${BUSINESS.freeTrial.hours}-hour trial`;
const delivery = `typically within ${BUSINESS.credentialDeliveryMinutes} minutes of payment confirmation`;
const fromPrice = getSubscriptionPrice(1, 1).priceFormatted;

const posts: Omit<BlogPost, "readTime">[] = [
  {
    slug: "how-to-choose-an-iptv-subscription-us",
    metaTitle: "How to Choose an IPTV Subscription: Buyer's Checklist | CENLIX",
    metaDescription:
      "A US buyer's checklist for IPTV subscriptions: trials, refund terms, connections, devices, safe payment methods and the red flags to avoid before you pay.",
    title: "HOW TO CHOOSE AN IPTV SUBSCRIPTION: A US BUYER'S CHECKLIST",
    excerpt:
      "The questions to ask before you pay for any IPTV subscription: what you actually get, trial and refund terms, connections, devices, payment protection and the red flags that should make you walk away.",
    category: "SUBSCRIPTIONS",
    publishedAt: "November 4, 2026",
    updatedAt: "December 10, 2026",
    publishedAtISO: "2026-11-04T00:00:00Z",
    updatedAtISO: "2026-12-10T00:00:00Z",
    theme: "purple",
    content: {
      intro:
        "IPTV subscriptions are easy to buy and hard to compare. Prices, channel counts and promises vary wildly, and many of the \"best IPTV\" lists you'll find in search results are written by the sellers they rank. This checklist covers what to confirm before you pay anyone, including us. At the end, you'll find how CENLIX answers each question.",
      sections: [
        {
          heading: "1. KNOW WHAT YOU'RE BUYING",
          body: [
            "An IPTV subscription gives you access to live TV channels and on-demand video delivered over your internet connection. What you actually receive is a login: usually an Xtream Codes account (server address, username and password) and an M3U playlist URL.",
            "The subscription is not an app. You still need a compatible player app on each device, and an internet connection fast enough for the number of screens you want to use. If a seller is vague about what you'll receive after paying, ask before you buy.",
          ],
        },
        {
          heading: "2. CHECK THE SERVICE IS LEGITIMATE AND STABLE",
          body: [
            "In the United States, a streaming service needs the rights to distribute the channels and titles it offers. Services that don't have them can be shut down or blocked without notice, and customers who prepaid for a year can lose what they paid.",
            "You can't audit a provider's contracts, but you can look for the signs of a business that intends to be around: a real contact email, written refund and cancellation policies, clear prices and specific claims rather than vague ones like \"every channel in the world.\" If a provider dodges direct questions about what it offers, treat that as your answer.",
          ],
        },
        {
          heading: "3. START WITH A TRIAL OR A SHORT PLAN",
          body: [
            "The only test that matters is your own TV, your own player app and your own internet connection, at the times you usually watch. Evening peak hours are when weak services struggle most.",
            "Use a free trial if one is offered, and choose a 1-month plan before you commit to a year. A longer plan is cheaper per month, but only worth it once you know the service works for you.",
          ],
          callout: {
            type: "tip",
            text: "During a trial, test the channels you'll actually watch, try the program guide, and play something on two devices at once if you plan to buy more than one connection.",
          },
        },
        {
          heading: "4. READ THE REFUND, CANCELLATION AND RENEWAL TERMS",
          body: [
            "Before paying, find three answers in writing: when you can get a refund, whether the plan renews automatically, and how to cancel. If the only place these terms exist is a chat message, that's a warning sign.",
          ],
        },
        {
          heading: "5. CHOOSE THE RIGHT NUMBER OF CONNECTIONS",
          body: [
            "A connection is one stream playing at a time. You can usually install your player on as many devices as you like; the connection count limits how many play at once.",
            "Count the screens that are likely to be in use at the same moment, not the devices you own. A household with a living-room TV and a bedroom TV that are often on together needs 2 connections, even if there are also phones and a tablet that are only used occasionally.",
          ],
        },
        {
          heading: "6. CHECK YOUR DEVICE, PLAYER APP AND INTERNET",
          body: [
            "Confirm there's a supported player app for your TV or streaming stick before you buy, and that your internet connection can handle the number of streams you need.",
          ],
          list: [
            "Device and app: [compatible devices and setup steps](/devices).",
            "Login type: [M3U vs Xtream Codes, and which to use](/blog/m3u-vs-xtream-codes).",
            "Bandwidth: [IPTV internet speed requirements](/blog/iptv-internet-speed-requirements).",
          ],
        },
        {
          heading: "7. PAY IN A WAY THAT PROTECTS YOU",
          body: [
            "How you pay affects what you can do if something goes wrong. The US Federal Trade Commission advises paying by credit card where possible, because credit cards come with legal protections and a dispute process. Under the Fair Credit Billing Act, you can dispute a charge for something that wasn't delivered as agreed, in writing, within 60 days of the statement that first shows it.",
            "Cryptocurrency payments, by contrast, are typically not reversible, and payment apps work more like cash than like a card. If buyer protection matters to you, pay by credit card or PayPal, and check your payment provider's own terms. Be very wary of any seller that will only accept crypto, gift cards or payment-app transfers.",
          ],
        },
        {
          heading: "8. RED FLAGS",
          body: ["Walk away, or at least ask hard questions, if you see any of these:"],
          list: [
            "\"Tested and ranked\" lists of IPTV providers hosted on unrelated websites, often published by the sellers at the top of the list.",
            "Countdown timers or \"only 3 spots left\" messages. A digital subscription doesn't run out of stock.",
            "\"Lifetime\" subscriptions or one-off prices that seem too good to last.",
            "No written refund policy, no cancellation terms, or no contact other than a chat app.",
            "Being asked to install a modified (\"premium unlocked\") player app from an unofficial download site.",
            "Being asked to pay only by crypto, gift card or payment-app transfer, with no order confirmation.",
          ],
        },
        {
          heading: "9. HOW CENLIX ANSWERS THESE QUESTIONS",
          body: [
            "Here are our answers to the same questions, so you can compare us with any other provider:",
          ],
          table: {
            caption: "CENLIX answers to the buyer's checklist",
            headers: ["Question", "CENLIX"],
            rows: [
              ["What do I receive?", "An Xtream Codes login and an M3U playlist URL by email, for use in a compatible player app."],
              ["Is there a trial?", `Yes, a ${trial}. [Request a free trial](${trialRequestHref()}).`],
              ["Plan lengths and prices", `1, 3, 6 or 12 months, from ${fromPrice}. [Every price is published](/pricing#price-grid).`],
              ["Connections", "1 to 4 simultaneous connections, priced openly."],
              ["How fast is delivery?", `Credentials are emailed ${delivery}.`],
              ["How can I pay?", `${paymentMethodsSentence().charAt(0).toUpperCase()}${paymentMethodsSentence().slice(1)}.`],
              ["Refunds and cancellation", "[Refund policy](/refund-policy) and [cancellation policy](/cancellation-policy)."],
              ["How do I contact you?", `By email at ${BUSINESS.supportEmail} or through our [contact page](/contact).`],
            ],
          },
        },
      ],
      conclusion:
        "Choose a provider that answers these questions plainly and in writing, test it on your own setup before paying for a long plan, and pay in a way that protects you. If you'd like to try CENLIX against this checklist, start with a [free trial](" +
        trialRequestHref() +
        ") or [compare our plans](/pricing).",
    },
    sources: [
      { label: "FTC: Online Shopping (paying by credit card)", url: "https://consumer.ftc.gov/articles/online-shopping" },
      { label: "FTC: What To Know About Cryptocurrency and Scams", url: "https://consumer.ftc.gov/articles/what-know-about-cryptocurrency-scams" },
    ],
  },
  {
    slug: "iptv-on-fire-tv-compatible-playback-apps",
    metaTitle: "How to Set Up IPTV on Fire TV Stick (Step-by-Step) | CENLIX",
    metaDescription:
      "Set up IPTV on Fire TV Stick: pick a player app, install it from the Appstore or with Downloader, add your Xtream Codes login and fix common errors.",
    title: "HOW TO SET UP IPTV ON FIRE TV STICK: STEP-BY-STEP GUIDE",
    excerpt:
      "Install a player app on your Fire TV Stick or Cube, add your CENLIX login in TiviMate or IPTV Smarters, load the program guide and fix the most common setup problems.",
    category: "DEVICES",
    publishedAt: "October 29, 2026",
    updatedAt: "December 10, 2026",
    publishedAtISO: "2026-10-29T00:00:00Z",
    updatedAtISO: "2026-12-10T00:00:00Z",
    theme: "orange",
    content: {
      intro:
        "Amazon Fire TV Sticks and the Fire TV Cube are among the most common streaming devices in US homes, and they work well with IPTV. Setup has three parts: install a player app, add your CENLIX login, and let the program guide load. Most people finish in about 15 minutes. App menus change between versions, so if a label on your screen differs slightly from this guide, choose the closest match.",
      sections: [
        {
          heading: "WHAT YOU NEED",
          body: [],
          list: [
            "A Fire TV Stick, Fire TV Cube or Fire TV smart TV, connected to the internet.",
            `Your CENLIX login: the server address, username and password from your activation email (or your ${trial} login).`,
            "A player app. CENLIX is a subscription, not an app, so you choose the player you prefer.",
            "Your Fire TV remote, and ideally a keyboard app on your phone to make typing easier.",
          ],
        },
        {
          heading: "CHOOSING A PLAYER APP",
          body: [
            "Any player that supports Xtream Codes or M3U will work with CENLIX. These are the three most commonly used on Fire TV:",
          ],
          table: {
            caption: "IPTV player apps for Fire TV",
            headers: ["Player", "How to install on Fire TV", "Login types", "Good to know"],
            rows: [
              ["TiviMate", "Not in the Amazon Appstore. Install with the Downloader app (Option B).", "Xtream Codes, M3U", "Cable-style program guide. Its optional Premium upgrade is sold by the app's developer and is separate from your CENLIX subscription."],
              ["IPTV Smarters Pro", "Search the Amazon Appstore first; if it isn't listed, use Downloader.", "Xtream Codes, M3U", "Separate sections for Live TV, Movies and Series."],
              ["XCIPTV", "Search the Amazon Appstore first; if it isn't listed, use Downloader.", "Xtream Codes", "Simple interface with a built-in player."],
            ],
            note: "App store availability changes, and some IPTV players have been removed from app stores in the past. Check the Appstore before using Downloader.",
          },
        },
        {
          heading: "OPTION A: INSTALL FROM THE AMAZON APPSTORE",
          body: ["If your chosen player is listed in the Appstore, this is the simplest and safest route."],
          steps: [
            "On the Fire TV home screen, select Find, then Search.",
            "Type the name of the player app and select it from the results.",
            "Select Get or Download and wait for it to install.",
            "Select Open, then continue with the login steps below.",
          ],
        },
        {
          heading: "OPTION B: INSTALL WITH THE DOWNLOADER APP",
          body: [
            "Players that aren't in the Appstore, such as TiviMate, are installed with Downloader, a free app from the Amazon Appstore that downloads and installs Android app files. You'll need to allow it to install apps first.",
          ],
          steps: [
            "Search the Amazon Appstore for Downloader and install it.",
            "Go to Settings > My Fire TV. If you don't see Developer Options, open About and select your Fire TV's name seven times until a message says you're now a developer, then go back.",
            "Open Developer Options. On newer Fire TVs, select Install unknown apps and turn it on for Downloader. On older models, turn on Apps from Unknown Sources.",
            "Open Downloader and enter the download address published by the player's developer on its official website.",
            "Install the app when prompted. When Downloader offers to delete the installation file, select Delete to free up space.",
            "Optionally, go back to Install unknown apps and turn it off for Downloader until you need it again.",
          ],
          callout: {
            type: "important",
            text: "Fire TV warns that apps from unknown sources can make your device and data more vulnerable. Only install players from their developer's official site, and never install modified \"premium unlocked\" versions offered by other sites or sellers.",
          },
        },
        {
          heading: "ADDING YOUR CENLIX LOGIN IN TIVIMATE",
          body: ["Use the Xtream Codes details from your activation email. They're case-sensitive, so type them exactly."],
          steps: [
            "Open TiviMate and select Add playlist.",
            "Choose Xtream Codes as the playlist type.",
            "Enter the server address exactly as it appears in your email, including http:// and any port number such as :8080.",
            "Enter your username and password, then select Next.",
            "TiviMate shows how many channels, movies and series it found. Name the playlist (for example, CENLIX) and select Done.",
            "Wait for the channel list and program guide to finish loading. The first load can take a few minutes.",
          ],
        },
        {
          heading: "ADDING YOUR CENLIX LOGIN IN IPTV SMARTERS PRO",
          body: [],
          steps: [
            "Open IPTV Smarters Pro and accept the terms if asked.",
            "Choose Login with Xtream Codes API.",
            "Enter any name (for example, CENLIX), then your username, password and server URL from your email.",
            "Select Add User and wait while the app downloads Live TV, Movies and Series.",
            "Open Live TV and choose a category to start watching.",
          ],
        },
        {
          heading: "LOADING THE PROGRAM GUIDE (EPG)",
          body: [
            "With an Xtream Codes login, most players load the program guide automatically. If the guide is empty, wait a few minutes after the first login, then use the player's option to update or refresh the EPG in its settings.",
            "If programs show at the wrong times, check your Fire TV's time zone, then look for an EPG time shift or offset setting in the player. [Learn how the program guide works](/blog/what-is-an-electronic-program-guide-epg).",
          ],
        },
        {
          heading: "FIXING COMMON PROBLEMS",
          body: [],
          table: {
            caption: "Common Fire TV IPTV problems and fixes",
            headers: ["Problem", "Likely cause", "What to try"],
            rows: [
              ["Login failed or invalid credentials", "A typo in the server address, username or password", "Re-enter the details exactly, including http:// and the port. Check capital letters and remove spaces at the end."],
              ["Buffering or freezing", "Weak Wi-Fi, a busy network or not enough bandwidth", "Restart the Fire TV and router, move to 5GHz Wi-Fi or a wired Ethernet adapter, and [check your internet speed](/blog/iptv-internet-speed-requirements)."],
              ["Program guide is empty", "The EPG hasn't downloaded yet", "Wait a few minutes, then refresh the EPG from the player's settings."],
              ["A stream stops when someone else starts watching", "More screens are playing than your plan allows", "Stop playback on another device, or [add connections](/pricing#price-grid)."],
              ["Downloader isn't listed under Install unknown apps", "Downloader hasn't been opened yet, or a Fire OS glitch", "Open Downloader once, then check again. Restarting the Fire TV can also help."],
            ],
          },
        },
      ],
      conclusion:
        "Once your player is installed and your login is added, CENLIX works like any other channel lineup on your Fire TV remote. If you get stuck, [contact support](/contact) with your Fire TV model, your player app and what you see on screen. Don't have a login yet? [Request a free trial](" +
        trialRequestHref() +
        ") or [choose a plan](/pricing).",
    },
  },
  {
    slug: "m3u-vs-xtream-codes",
    metaTitle: "M3U vs Xtream Codes: Which IPTV Login Should You Use? | CENLIX",
    metaDescription:
      "M3U playlist or Xtream Codes login? See how each works, how they handle movies, series and the program guide, which apps support them, and which to use.",
    title: "M3U VS XTREAM CODES: WHICH IPTV LOGIN SHOULD YOU USE?",
    excerpt:
      "Your CENLIX activation email includes two ways to log in. Here's what an M3U playlist and an Xtream Codes login are, how they differ, and which one to choose for your player.",
    category: "GUIDES",
    publishedAt: "December 10, 2026",
    updatedAt: "December 10, 2026",
    publishedAtISO: "2026-12-10T00:00:00Z",
    updatedAtISO: "2026-12-10T00:00:00Z",
    theme: "gold",
    content: {
      intro:
        "When you set up a player app, it usually asks how you want to log in: with an M3U playlist or with Xtream Codes. Both give you the same CENLIX channels, but they work differently, and the choice affects how your movies, series and program guide appear. **Short answer:** use Xtream Codes whenever your player supports it, and use the M3U playlist for players that don't.",
      sections: [
        {
          heading: "WHAT IS AN M3U PLAYLIST?",
          body: [
            "M3U is a simple text-file format for playlists. Each entry lists a name and the address of a stream. IPTV players read the file and show each entry as a channel. The extended form of the format starts with an #EXTM3U line and adds an #EXTINF line before each stream, with details such as the channel name, logo and group.",
            "With CENLIX, you don't download the file yourself. You paste a playlist URL into your player, and the player fetches the current list from it. A redacted example looks like this:",
          ],
          code: {
            label: "M3U playlist URL (example)",
            text: "http://server.example.com:8080/get.php?username=YOUR_USERNAME&password=YOUR_PASSWORD&type=m3u_plus&output=ts",
          },
        },
        {
          heading: "WHAT IS AN XTREAM CODES LOGIN?",
          body: [
            "Xtream Codes started as the name of server software used by IPTV services, and it's now the common name for a login format. Instead of one long playlist, you enter three details: a server address, a username and a password.",
            "The player then asks the server for live channels, movies, series and the program guide separately. That's why Xtream Codes logins usually give you neatly organised Movies and Series sections, with posters and episode lists, rather than one very long channel list.",
          ],
          code: {
            label: "Xtream Codes login (example)",
            text: "Server:   http://server.example.com:8080\nUsername: YOUR_USERNAME\nPassword: YOUR_PASSWORD",
          },
        },
        {
          heading: "THE DIFFERENCES THAT MATTER",
          body: [],
          table: {
            caption: "M3U playlist compared with Xtream Codes login",
            headers: ["", "M3U playlist", "Xtream Codes"],
            rows: [
              ["What you enter", "One playlist URL", "Server address, username and password"],
              ["Movies and series", "Often mixed into one long list", "Separate sections with posters, seasons and episodes"],
              ["Program guide (EPG)", "Sometimes needs a separate EPG (XMLTV) URL", "Usually loads automatically"],
              ["Updates", "The player reloads the whole playlist", "The player requests only what it needs"],
              ["Works with", "Almost every IPTV player, plus VLC", "Most dedicated IPTV players, but not VLC"],
            ],
          },
        },
        {
          heading: "WHICH PLAYERS SUPPORT WHICH",
          body: [],
          table: {
            caption: "Login types supported by common players",
            headers: ["Player", "Xtream Codes", "M3U"],
            rows: [
              ["TiviMate (Android TV, Fire TV)", "Yes", "Yes"],
              ["IPTV Smarters Pro", "Yes", "Yes"],
              ["VLC media player (Windows, macOS)", "No", "Yes"],
            ],
            note: "Other players are listed on our [compatible devices page](/devices). If a player offers both, choose Xtream Codes.",
          },
        },
        {
          heading: "HOW THE PROGRAM GUIDE WORKS WITH EACH",
          body: [
            "Program guide data for IPTV is usually supplied in XMLTV, an XML format for TV listings. With an Xtream Codes login, the player knows where to find it and loads it for you. With an M3U playlist, some players read the guide address from the playlist itself; others ask you to add an EPG URL in their settings.",
            "If your guide is empty on an M3U setup, switching to an Xtream Codes login is often the quickest fix. [Read more about how the EPG works](/blog/what-is-an-electronic-program-guide-epg).",
          ],
        },
        {
          heading: "KEEP YOUR LOGIN PRIVATE",
          body: [
            "Notice that the M3U URL contains your username and password. Anyone who has that link can use your subscription and take up your connections. Treat both login types like a password: don't post screenshots of them, and don't share them outside your household.",
          ],
          callout: {
            type: "important",
            text: "If a stream stops when nobody else in your home is watching, someone else may be using your login. [Contact support](/contact) so we can help.",
          },
        },
        {
          heading: "WHICH SHOULD YOU USE?",
          body: [],
          list: [
            "**Use Xtream Codes** in TiviMate, IPTV Smarters and any other player that supports it. You get organised movie and series sections and an automatic program guide.",
            "**Use the M3U playlist** in VLC, in TV apps that only accept a playlist, or when a player has no Xtream Codes option.",
            "**Use both if you like.** You can use Xtream Codes on your TV and the M3U playlist in VLC on a laptop. Each screen playing at the same time still counts toward your connections.",
          ],
        },
      ],
      conclusion:
        "Both login types reach the same CENLIX service. Xtream Codes is the better experience where it's supported, and M3U is the universal fallback. For step-by-step instructions, see the [Fire TV setup guide](/blog/iptv-on-fire-tv-compatible-playback-apps) or the [setup steps for your device](/devices), and see [what's included in every plan](/features).",
    },
    sources: [
      { label: "Wikipedia: M3U (playlist format)", url: "https://en.wikipedia.org/wiki/M3U" },
      { label: "Wikipedia: XMLTV (TV listings format)", url: "https://en.wikipedia.org/wiki/XMLTV" },
    ],
  },
  {
    slug: "iptv-internet-speed-requirements",
    metaTitle: "IPTV Internet Speed Requirements (HD, FHD & 4K) | CENLIX",
    metaDescription:
      "How much internet speed you need for IPTV in HD, Full HD and 4K, how to add it up for several screens, and what to check when streams buffer.",
    title: "IPTV INTERNET SPEED REQUIREMENTS: HOW MUCH DO YOU NEED?",
    excerpt:
      "The download speed you need for IPTV in HD, Full HD and 4K, how to calculate it for several screens at once, how to test your connection, and when buffering isn't your speed at all.",
    category: "STREAMING TIPS",
    publishedAt: "December 10, 2026",
    updatedAt: "December 10, 2026",
    publishedAtISO: "2026-12-10T00:00:00Z",
    updatedAtISO: "2026-12-10T00:00:00Z",
    theme: "green",
    content: {
      intro:
        "IPTV streams over your home internet connection, so your download speed decides how many screens can play at once and at what picture quality. The good news is that most US broadband plans are fast enough. The catch is that every stream needs its own share, and Wi-Fi often delivers far less than the speed you pay for.",
      sections: [
        {
          heading: "SPEED NEEDED PER STREAM",
          body: [
            "There's no single official figure for IPTV, but the guidance published for streaming video is a good starting point. The table shows two widely used references:",
          ],
          table: {
            caption: "Recommended download speed per stream",
            headers: ["Picture quality", "Netflix recommendation", "FCC guideline"],
            rows: [
              ["HD (720p)", "3 Mbps", "5 to 8 Mbps (HD)"],
              ["Full HD (1080p)", "5 Mbps", "5 to 8 Mbps (HD)"],
              ["4K Ultra HD", "15 Mbps", "25 Mbps"],
            ],
            note: "Figures from the Netflix Help Center and the FCC Broadband Speed Guide (see sources). The FCC notes its figures are rough guidelines for one activity at a time.",
          },
          callout: {
            type: "tip",
            text: "Live TV is encoded in real time, so it can need more bandwidth than an on-demand film at the same resolution. Plan with the higher FCC figures to leave a margin.",
          },
        },
        {
          heading: "ADDING IT UP FOR SEVERAL SCREENS",
          body: [
            "Each simultaneous connection is a separate stream, so the speeds add up. This table uses the upper end of the FCC guidelines as a planning figure:",
          ],
          table: {
            caption: "Planning figures for simultaneous streams",
            headers: ["Screens playing at once", "Full HD", "4K"],
            rows: [
              ["1", "8 Mbps", "25 Mbps"],
              ["2", "16 Mbps", "50 Mbps"],
              ["3", "24 Mbps", "75 Mbps"],
              ["4", "32 Mbps", "100 Mbps"],
            ],
            note: "Calculated by multiplying the FCC's upper per-stream figure by the number of screens. Leave extra headroom for everything else using your internet at the same time, such as video calls, gaming and downloads.",
          },
        },
        {
          heading: "WI-FI OR ETHERNET?",
          body: [
            "Your broadband plan's speed is measured at the router. What reaches your TV over Wi-Fi can be much lower, especially through walls or on the crowded 2.4GHz band.",
          ],
          list: [
            "**Ethernet is best.** A wired connection is the most stable option for a TV or streaming box. Fire TV Sticks can use an Ethernet adapter.",
            "**Use 5GHz Wi-Fi** if a cable isn't practical, and keep the router in the open rather than in a cabinet.",
            "**Move the router or add a mesh point** if the TV is far from it. [More ways to improve your home Wi-Fi](/blog/improving-home-internet-connection-for-streaming).",
          ],
        },
        {
          heading: "HOW TO TEST YOUR SPEED",
          body: [],
          steps: [
            "Run the test on the device you watch on, or on a phone held right next to it, not next to the router.",
            "Use a simple test such as Fast.com, which Netflix suggests for checking streaming speed.",
            "Test at the time you usually watch. Evening peak hours are often slower than the middle of the day.",
            "Compare the result with the tables above for the number of screens you plan to use.",
          ],
        },
        {
          heading: "WHEN BUFFERING ISN'T YOUR SPEED",
          body: [
            "If your speed test comfortably beats the figures above but streams still buffer, the cause may be elsewhere:",
          ],
          list: [
            "**One channel buffers, others don't:** the problem is likely with that channel. [Contact support](/contact) with the channel name and the time.",
            "**A stream stops when someone else starts watching:** you may be over your connection count. [Compare connection prices](/pricing#price-grid).",
            "**Everything buffers on one device only:** restart the device and the player app, and clear the app's cache if it offers that option.",
          ],
        },
      ],
      conclusion:
        "For most homes, a connection of 25 Mbps or more covers two Full HD screens with room to spare; 4K on several TVs needs far more. Test your speed where you watch, use Ethernet or 5GHz Wi-Fi where you can, and choose a connection count that matches the screens you'll use at once. The best way to be sure is to try it: [request a free trial](" +
        trialRequestHref() +
        ") or [see our plans](/pricing).",
    },
    sources: [
      { label: "Netflix Help Center: Internet connection speed recommendations", url: "https://help.netflix.com/en/node/306" },
      { label: "FCC: Broadband Speed Guide", url: "https://www.fcc.gov/consumers/guides/broadband-speed-guide" },
    ],
  },
  {
    slug: "what-is-an-electronic-program-guide-epg",
    metaTitle: "What is an Electronic Program Guide (EPG)? | CENLIX",
    metaDescription:
      "Learn what an Electronic Program Guide (EPG) is, how XMLTV TV schedule feeds work with your IPTV subscription, and how to keep it updated.",
    title: "WHAT IS AN ELECTRONIC PROGRAM GUIDE (EPG) IN IPTV?",
    excerpt:
      "Learn what an Electronic Program Guide (EPG) is, how schedule metadata reaches your device, and why it is an essential part of your IPTV viewing experience.",
    category: "GUIDES",
    publishedAt: "October 22, 2026",
    updatedAt: "December 10, 2026",
    publishedAtISO: "2026-10-22T00:00:00Z",
    updatedAtISO: "2026-12-10T00:00:00Z",
    theme: "green",
    content: {
      intro:
        "An Electronic Program Guide, commonly referred to as an EPG, is the digital schedule grid that displays current and upcoming television programs on your screen.",
      sections: [
        {
          heading: "HOW AN EPG WORKS WITH YOUR SUBSCRIPTION",
          body: [
            "When you activate your CENLIX IPTV subscription, your account includes access to our EPG data feed (often formatted in XMLTV). Your playback application downloads this schedule file and maps broadcast titles, episode summaries, and air times to each corresponding channel.",
            "With an Xtream Codes login, most players load the guide automatically. With an M3U playlist, you may need to add the guide address separately. [See the difference between M3U and Xtream Codes](/blog/m3u-vs-xtream-codes).",
          ],
        },
        {
          heading: "KEY BENEFITS OF AN INTEGRATED EPG",
          body: [],
          list: [
            "**Time shifting and scheduling:** see what is airing later in the day or over the weekend.",
            "**Detailed program descriptions:** read summaries and episode notes before tuning in.",
            "**Channel organization:** identify channels by their category, genre, or regional schedule.",
          ],
          callout: {
            type: "tip",
            text: "Most playback players allow you to set an automatic refresh interval (e.g., daily) so your schedule guide remains current without manual updates.",
          },
        },
        {
          heading: "IF YOUR GUIDE IS EMPTY OR WRONG",
          body: [
            "After your first login, give the player a few minutes to download the guide, then use its update or refresh EPG option. If programs appear at the wrong times, check your device's time zone and the player's EPG time shift setting. Still stuck? See the troubleshooting table in our [Fire TV setup guide](/blog/iptv-on-fire-tv-compatible-playback-apps) or [contact support](/contact).",
          ],
        },
      ],
      conclusion:
        "An accurate EPG transforms live TV streaming from guesswork into a structured, effortless television viewing experience. See [what's included in every CENLIX plan](/features).",
    },
  },
  {
    slug: "improving-home-internet-connection-for-streaming",
    metaTitle: "Improve Your Home Wi-Fi for IPTV Streaming | CENLIX",
    metaDescription:
      "Practical tips to improve home Wi-Fi for IPTV: use 5GHz or Ethernet, place your router well and restart your equipment to reduce buffering.",
    title: "HOW TO IMPROVE YOUR HOME INTERNET CONNECTION FOR SMOOTH STREAMING",
    excerpt:
      "Practical tips to optimize your Wi-Fi router and home network for a smoother, buffer-free IPTV viewing experience on your connected televisions.",
    category: "STREAMING TIPS",
    publishedAt: "October 10, 2026",
    updatedAt: "December 10, 2026",
    publishedAtISO: "2026-10-10T00:00:00Z",
    updatedAtISO: "2026-12-10T00:00:00Z",
    theme: "purple",
    content: {
      intro:
        "Continuous live video streaming relies on a stable connection. Here are practical adjustments you can make to your home network for more consistent streaming. First, check how much speed you actually need: [IPTV internet speed requirements](/blog/iptv-internet-speed-requirements).",
      sections: [
        {
          heading: "1. CONNECTING VIA 5GHZ WI-FI OR ETHERNET",
          body: [
            "The 2.4GHz Wi-Fi band is often crowded by neighboring networks and household devices. Connecting your streaming TV box to a 5GHz Wi-Fi band or using a direct wired Ethernet cable usually provides a faster, more stable connection for HD and 4K video.",
          ],
        },
        {
          heading: "2. PLACING YOUR ROUTER WELL",
          body: [
            "Walls, floors and metal objects weaken Wi-Fi. Keep the router in an open, central spot, raised off the floor and out of cabinets. In larger homes, a mesh Wi-Fi system can carry a stronger signal to the TV.",
          ],
        },
        {
          heading: "3. RESTARTING YOUR EQUIPMENT",
          body: [
            "Restarting your router and streaming device occasionally can clear temporary faults that slow a connection. If buffering starts suddenly, restart both before changing anything else.",
          ],
        },
      ],
      conclusion:
        "A few simple adjustments to your home network can noticeably improve stream stability across your household devices. If one device still buffers, see the troubleshooting table in our [Fire TV setup guide](/blog/iptv-on-fire-tv-compatible-playback-apps).",
    },
  },
];

/** Strips link and bold markup so word counts reflect what readers see. */
function plainText(text: string): string {
  return text.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/\*\*/g, "");
}

export function postPlainText(post: Pick<BlogPost, "content" | "excerpt">): string {
  const parts: string[] = [post.content.intro];
  for (const s of post.content.sections) {
    parts.push(s.heading, ...s.body, ...(s.list ?? []), ...(s.steps ?? []));
    if (s.table) parts.push(...s.table.rows.flat(), s.table.note ?? "");
    if (s.callout) parts.push(s.callout.text);
  }
  parts.push(post.content.conclusion);
  return plainText(parts.join(" "));
}

/** About 220 words per minute, rounded up, minimum 2 minutes. */
function estimateReadTime(post: Omit<BlogPost, "readTime">): string {
  const words = postPlainText(post).split(/\s+/).filter(Boolean).length;
  return `${Math.max(2, Math.ceil(words / 220))} MIN READ`;
}

export const blogPosts: BlogPost[] = posts.map((post) => ({
  ...post,
  readTime: estimateReadTime(post),
}));

/**
 * Articles that were merged into other pages. Kept here so next.config.mjs
 * can 301 them and so nothing re-creates the slugs by accident.
 */
export const RETIRED_BLOG_SLUGS: Record<string, string> = {
  "iptv-subscription-plans-monthly-vs-annual": "/pricing",
  "understanding-iptv-device-compatibility": "/devices",
};
