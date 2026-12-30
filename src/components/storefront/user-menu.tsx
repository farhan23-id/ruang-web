"use client";

import { User } from "lucide-react";
import { useTranslations } from "next-intl";
import { useAuth, useLogout } from "@/features/auth/hooks";
import { Link } from "@/i18n/navigation";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Skeleton } from "../ui/skeleton";

export function UserMenu() {
  const t = useTranslations("header");
  const { profile, status } = useAuth();
  const { mutate: logout, isPending } = useLogout();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="ghost" size="icon" />}
        aria-label={t("account")}
      >
        <User />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        {status !== "loading" && (
          <>
            <DropdownMenuGroup>
              <DropdownMenuLabel>{profile?.fullName ?? t("guest")}</DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
          </>
        )}
        {status === "loading" && (
          <div className="space-y-2 p-1.5" aria-busy="true">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        )}

        {status === "guest" && (
          <>
            <DropdownMenuItem render={<Link href="/login" />}>{t("login")}</DropdownMenuItem>
            <DropdownMenuItem render={<Link href="/register" />}>{t("register")}</DropdownMenuItem>
          </>
        )}

        {status === "authenticated" && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem render={<Link href="/account" />}>{t("myAccount")}</DropdownMenuItem>
            <DropdownMenuItem disabled={isPending} onClick={() => logout()}>
              {t("logout")}
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
