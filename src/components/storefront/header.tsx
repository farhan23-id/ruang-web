import { NAV_ITEMS } from "@/lib/nav-items";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import HeaderActions from "./header-actions";
import Logo from "./logo";
import MobileMenu from "./mobile-menu";
import SearchBar from "./search-bar";

function Header() {
  const t = useTranslations("nav");

  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="container-page flex h-16 items-center gap-4 lg:gap-8">
        <MobileMenu />
        <Logo />
        <nav className="hidden gap-5 lg:flex">
          {NAV_ITEMS.slice(0, 4).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm whitespace-nowrap text-muted-foreground hover:text-foreground"
            >
              {t(item.shortLabelKey ?? item.labelKey)}
            </Link>
          ))}
        </nav>
        <div className="ml-auto hidden w-full max-w-72 lg:block">
          <SearchBar />
        </div>
        <div className="ml-auto lg:ml-0">
          <HeaderActions />
        </div>
      </div>
    </header>
  );
}

export default Header;
