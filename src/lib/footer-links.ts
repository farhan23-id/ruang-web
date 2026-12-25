type FooterColumnData = {
  title: string;
  children: { label: string; href?: string }[];
};

export const FOOTER_LINKS: FooterColumnData[] = [
  {
    title: "Kontak",
    children: [
      { label: "halo@ruang.id", href: "mailto:halo@ruang.id" },
      { label: "0811-2000-3000", href: "tel:081120003000" },
      { label: "Senin-Jumat, 09.00-17.00 WIB" },
    ],
  },
  {
    title: "Bantuan",
    children: [
      { label: "Cara belanja", href: "/help/how-to-shop" },
      { label: "Pengiriman & ongkir", href: "/help/shipping" },
      { label: "Pengembalian barang", href: "/help/returns" },
      { label: "Lacak pesanan", href: "/orders/track" },
    ],
  },
  {
    title: "Kebijakan",
    children: [
      { label: "Syarat & ketentuan", href: "/terms" },
      { label: "Kebijakan privasi", href: "/privacy" },
      { label: "Kebijakan pengembalian", href: "/return-policy" },
    ],
  },
];
