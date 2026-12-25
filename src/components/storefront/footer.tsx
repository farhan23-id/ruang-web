import Link from "next/link";
import { FOOTER_LINKS } from "@/lib/footer-links";
import Logo from "./logo";

function FooterColumns() {
  return (
    <>
      {FOOTER_LINKS.map((column) => (
        <div key={column.title}>
          <h2 className="text-sm font-medium">{column.title}</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            {column.children.map((item) => (
              <li key={item.label}>
                {item.href ? (
                  <Link href={item.href} className="hover:text-foreground">
                    {item.label}
                  </Link>
                ) : (
                  <span>{item.label}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}

function Footer() {
  return (
    <footer className="border-t bg-muted/40">
      <div className="container-page grid grid-cols-1 gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-3 max-w-64 text-sm text-muted-foreground">
            Barang sehari-hari yang dibuat sederhana, tahan lama, dan pas untuk ruang Anda.
          </p>
        </div>
        <FooterColumns />
      </div>
      <div className="container-page border-t py-6 text-xs text-muted-foreground">
        © 2026 RUANG. Semua harga sudah termasuk pajak.
      </div>
    </footer>
  );
}

export default Footer;
