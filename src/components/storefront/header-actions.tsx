"use client";

import { Link } from "@/i18n/navigation";
import { Heart, ShoppingBag, User } from "lucide-react";
import { useTranslations } from "next-intl";
import { ThemeToggle } from "../shared/theme-toggle";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";

function HeaderActions() {
  const cartCount = 1;
  const t = useTranslations();

  return (
    <div className="flex flex-row gap-2">
      <ThemeToggle />
      <Button
        variant="ghost"
        size="icon"
        nativeButton={false}
        render={<Link href="/wishlist" />}
        aria-label={t("header.wishlist")}
      >
        <Heart />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        nativeButton={false}
        render={<Link href="/account" />}
        aria-label={t("header.account")}
      >
        <User />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="relative"
        nativeButton={false}
        render={<Link href="/cart" />}
        aria-label={t("cart.label", { count: cartCount })}
      >
        <ShoppingBag />
        {cartCount > 0 && (
          <Badge className="absolute -top-1 -right-1 size-4 bg-ink p-0 text-[10px] text-ink-foreground">
            {cartCount}
          </Badge>
        )}
      </Button>
    </div>
  );
}

export default HeaderActions;
