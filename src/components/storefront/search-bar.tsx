import { Search } from "lucide-react";
import { Input } from "../ui/input";
import { useLocale, useTranslations } from "next-intl";
import { getPathname } from "@/i18n/navigation";

function SearchBar() {
  const t = useTranslations("search");
  const locale = useLocale();
  const action = getPathname({ href: "/products", locale });

  return (
    <form action={action} role="search" className="relative">
      <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        type="search"
        name="q"
        placeholder={t("placeholder")}
        aria-label={t("label")}
        className="h-10 rounded-full bg-muted pl-9 focus-visible:ring-0"
      />
    </form>
  );
}

export default SearchBar;
