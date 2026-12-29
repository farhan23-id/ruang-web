import { useTranslations } from "next-intl";
import { LoginForm } from "@/features/auth/components/login-form";
import { Link } from "@/i18n/navigation";

export default function LoginPage() {
  const t = useTranslations("auth");

  return (
    <>
      <LoginForm />
      <div className="mt-4 space-y-2 text-center text-xs text-muted-foreground">
        <p>
          {t("noAccount")}{" "}
          <Link href="/register" className="underline">
            {t("register")}
          </Link>
        </p>
        <Link href="/">{t("backToStore")}</Link>
      </div>
    </>
  );
}
