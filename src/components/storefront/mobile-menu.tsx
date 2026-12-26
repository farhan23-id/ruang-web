import { Link } from "@/i18n/navigation";
import { NAV_ITEMS } from "@/lib/nav-items";
import { Menu } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "../ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "../ui/sheet";
import SearchBar from "./search-bar";

function MobileMenu() {
  const t = useTranslations("nav");

  return (
    <Sheet>
      <SheetTrigger
        render={<Button variant="ghost" size="icon" className="lg:hidden" />}
        aria-label={t("openMenu")}
      >
        <Menu />
      </SheetTrigger>
      <SheetContent side="left">
        <SheetTitle className="sr-only">{t("menu")}</SheetTitle>
        <div className="px-4 pt-14">
          <SearchBar />
          <nav className="mt-6 flex flex-col">
            {NAV_ITEMS.map((item) => (
              <SheetClose
                key={item.href}
                nativeButton={false}
                render={<Link href={item.href} />}
                className="px-2 py-2.5 text-sm text-muted-foreground hover:text-foreground"
              >
                {t(item.labelKey)}
              </SheetClose>
            ))}
          </nav>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export default MobileMenu;
