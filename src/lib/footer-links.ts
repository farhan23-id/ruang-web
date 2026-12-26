type FooterItem = { labelKey: string; href?: string } | { label: string; href: string };

type FooterColumnData = {
  key: string;
  children: FooterItem[];
};

export const FOOTER_LINKS: FooterColumnData[] = [
  {
    key: "contact",
    children: [
      { label: "halo@ruang.id", href: "mailto:halo@ruang.id" },
      { label: "0811-2000-3000", href: "tel:081120003000" },
      { labelKey: "hours" },
    ],
  },
  {
    key: "help",
    children: [
      { labelKey: "howToShop", href: "/help/how-to-shop" },
      { labelKey: "shipping", href: "/help/shipping" },
      { labelKey: "returns", href: "/help/returns" },
      { labelKey: "trackOrder", href: "/orders/track" },
    ],
  },
  {
    key: "policy",
    children: [
      { labelKey: "terms", href: "/terms" },
      { labelKey: "privacy", href: "/privacy" },
      { labelKey: "returnPolicy", href: "/return-policy" },
    ],
  },
];
