"use client";

import { ThemeToggle } from "../theme-toggle";
import { Heart, User, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";

function HeaderActions() {
  const cartCount = 1; // taruh di atas return

  return (
    <div className="flex flex-row gap-2">
      <ThemeToggle />
      <Button
        variant="ghost"
        size="icon"
        nativeButton={false}
        render={<Link href="/wishlist" />}
        aria-label="Wishlist"
      >
        <Heart />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        nativeButton={false}
        render={<Link href="/account" />}
        aria-label="Account"
      >
        <User />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="relative"
        nativeButton={false}
        render={<Link href="/cart" />}
        aria-label={`Keranjang, ${cartCount} barang`}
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
