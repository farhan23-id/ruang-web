import { useTranslations } from "next-intl";
import { RegisterForm } from "@/features/auth/components/register-form";
import { Link } from "@/i18n/navigation";

export default function RegisterPage() {
  const t = useTranslations("auth");

  return (
    <>
      <RegisterForm />
      <div className="mt-4 space-y-2 text-center text-xs text-muted-foreground">
        <p>
          {t("haveAccount")}{" "}
          <Link href="/login" className="underline">
            {t("login")}
          </Link>
        </p>
        <Link href="/">{t("backToStore")}</Link>
      </div>
    </>
  );
}
