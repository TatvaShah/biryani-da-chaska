import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Biryani Da Chaska",
  tagline: "Biryani cravings? We got you! Freshly made biryani, preorders only, in Milton.",
  category: "Home kitchen biryani",
  schemaType: "FoodEstablishment",
  area: "Milton, ON",
  siteUrl: "https://biryani-da-chaska-ca.vercel.app",

  theme: {
    preset: "warm-food",
    colors: { accent: "#9f5b87" },
    wordmark: "display",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Biryani preorders in Milton",
    headline: "Biryani cravings? We got you!",
    subhead: "Trust us, you won't stop at just one plate. Biryani Da Chaska makes fresh biryani to preorder in Milton, by the plate, by the box and in party trays. Preorders only, so DM us to place your order.",
    primaryCta: { label: "DM to order", href: "https://ig.me/m/biryanidachaska" },
    images: [
      { src: "/images/post-4.jpg", alt: "A plate of freshly made biryani on a table with flowers by Biryani Da Chaska", width: 480, height: 852 },
      { src: "/images/post-3.jpg", alt: "Foil party trays filled with biryani by Biryani Da Chaska", width: 480, height: 853 },
      { src: "/images/post-2.jpg", alt: "A close view of biryani topped with fried onions by Biryani Da Chaska", width: 480, height: 852 },
    ],
    secondaryCta: { label: "See the biryani", href: "#gallery" },
  },

  highlights: [
    "Freshly made biryani",
    "Preorders only",
    "Plates, boxes and party trays",
    "Milton, ON",
    "DM to order",
  ],

  about: {
    title: "Ik Plate, Te Dil Khush!",
    body: [
      "Biryani Da Chaska is a Milton home kitchen making biryani fresh to preorder. Nothing is more peaceful than a plate of freshly made biryani.",
      "Order by the plate, by the box or in foil party trays for your next get together. Spreading love, one box at a time. Preorders only, so DM us to book yours.",
    ],
    image: { src: "/images/post-3.jpg", alt: "Foil party trays filled with biryani by Biryani Da Chaska", width: 480, height: 853 },
  },

  menu: {
    label: "Menu",
    title: "Fresh biryani, made to order",
    variant: "list",
    showPrices: false,
    priceNote: "Preorders only. DM us for this week's options and pricing.",
    groups: [
      {
        title: "Biryani",
        items: [
          { name: "Biryani by the plate", description: "Freshly made biryani, plated." },
          { name: "Boxed biryani", description: "Spreading love, one box at a time." },
          { name: "Biryani party trays", description: "Foil trays of biryani for gatherings and parties." },
        ],
      },
    ],
    footnote: "Preorders only. Milton, ON.",
  },

  gallery: {
    title: "Fresh from our kitchen",
    items: [
      { src: "/images/post-4.jpg", width: 480, height: 852, alt: "A plate of freshly made biryani on a table with flowers by Biryani Da Chaska", caption: "A plate of biryani", href: "https://www.instagram.com/p/Dgnxz2fy40F/" },
      { src: "/images/post-3.jpg", width: 480, height: 853, alt: "Foil party trays filled with biryani by Biryani Da Chaska", caption: "Party trays", href: "https://www.instagram.com/p/DgbCDNbOYZO/" },
      { src: "/images/post-2.jpg", width: 480, height: 852, alt: "A close view of biryani topped with fried onions by Biryani Da Chaska", caption: "Topped and ready", href: "https://www.instagram.com/p/DgjP33FuQix/" },
      { src: "/images/post-1.jpg", width: 480, height: 852, alt: "Two foil trays of biryani garnished with herbs by Biryani Da Chaska", caption: "Biryani trays", href: "https://www.instagram.com/p/Dgq9U62uQGA/" },
      { src: "/images/post-7.jpg", width: 480, height: 852, alt: "A tray of biryani with herbs by Biryani Da Chaska", caption: "Fresh tray", href: "https://www.instagram.com/p/DgYNUIgyM1B/" },
      { src: "/images/post-6.jpg", width: 480, height: 852, alt: "A serving of biryani on a floral plate by Biryani Da Chaska", caption: "One more plate", href: "https://www.instagram.com/p/DgvqLkOywi_/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "biryanidachaska",
    embeds: ["https://www.instagram.com/p/Dgnxz2fy40F/", "https://www.instagram.com/p/DgjP33FuQix/", "https://www.instagram.com/p/DgtxMnVx5_f/"],
  },

  order: {
    label: "How to order",
    title: "Preorder your biryani",
    intro: "We take preorders only. Send us a DM with your order and pickup or delivery details and we will confirm it with you.",
    headerCtaLabel: "Order",
    dmMessage: "Hi Biryani Da Chaska! I would like to preorder biryani.\nPlates, boxes or a party tray:\nQuantity:\nDate:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/biryanidachaska" },
    ],
    note: "Preorders only. Milton, ON.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I order?", a: "DM us on Instagram to place your preorder." },
    { q: "Do you take walk in orders?", a: "No. We take preorders only." },
    { q: "Where are you located?", a: "Milton, Ontario." },
    { q: "Can I order for a party?", a: "Yes. Biryani is available in foil party trays. DM us to book." },
  ],

  contact: {
    title: "Contact",
    area: "Milton, ON",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/biryanidachaska/" },
    ],
  },

  seo: {
    title: "Biryani Da Chaska | Fresh biryani preorders in Milton",
    description: "Biryani cravings? We got you! Freshly made biryani by the plate, box and party tray in Milton. Preorders only, DM to order.",
    keywords: ["Biryani Da Chaska", "biryani Milton", "biryani preorder Milton", "biryani party tray GTA"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
