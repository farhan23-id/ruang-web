import { Link } from "@/i18n/navigation";
import { FOOTER_LINKS } from "@/lib/footer-links";
import { useTranslations } from "next-intl";
import Logo from "./logo";

function FooterColumns() {
  const t = useTranslations("footer");

  return (
    <>
      {FOOTER_LINKS.map((column) => (
        <div key={column.key}>
          <h2 className="text-sm font-medium">{t(`${column.key}.title`)}</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            {column.children.map((item) => {
              const text = "labelKey" in item ? t(`${column.key}.${item.labelKey}`) : item.label;

              return (
                <li key={text}>
                  {item.href ? (
                    <Link href={item.href} className="hover:text-foreground">
                      {text}
                    </Link>
                  ) : (
                    <span>{text}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </>
  );
}

function Footer() {
  const t = useTranslations("footer");

  return (
    <footer className="border-t bg-muted/40">
      <div className="container-page grid grid-cols-1 gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-3 max-w-64 text-sm text-muted-foreground">{t("tagline")}</p>
        </div>
        <FooterColumns />
      </div>
      <div className="container-page border-t py-6 text-xs text-muted-foreground">
        {t("copyright", { year: "2026" })}
      </div>
    </footer>
  );
}

export default Footer;
