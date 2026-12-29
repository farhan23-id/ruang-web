"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { loginSchema, type LoginInput } from "../schemas";
import { isAuthApiError } from "@supabase/supabase-js";
import { toast } from "sonner";
import { useRouter } from "@/i18n/navigation";
import { ApiError } from "@/lib/api-client";
import { useLogin } from "../hooks";
import { getSafeNext } from "../redirect";

export function LoginForm() {
  const t = useTranslations("auth");
  const tv = useTranslations("validation");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const router = useRouter();
  const { mutate, isPending, isSuccess } = useLogin();
  const isLoading = isPending || isSuccess;

  const getErrorKey = (error: Error) => {
    if (isAuthApiError(error) && error.code === "invalid_credentials")
      return "errors.invalidCredentials";
    if (isAuthApiError(error) && error.code === "email_not_confirmed")
      return "errors.emailNotConfirmed";
    if (error instanceof ApiError && error.status === 403) return "errors.accountDisabled";
    return "errors.unknown";
  };

  const onSubmit = (values: LoginInput) => {
    mutate(values, {
      onSuccess: () => {
        const next = new URLSearchParams(window.location.search).get("next");
        router.replace(getSafeNext(next, window.location.origin));
      },
      onError: (error) => toast.error(t(getErrorKey(error))),
    });
  };

  return (
    <Card className="py-6 dark:bg-background">
      <CardContent className="px-6">
        <form method="post" onSubmit={handleSubmit(onSubmit)} noValidate>
          <FieldGroup>
            <Field data-invalid={!!errors.email}>
              <FieldLabel htmlFor="email">{t("email")}</FieldLabel>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                placeholder={t("emailPlaceholder")}
                className="h-9 shadow-xs dark:bg-transparent"
                aria-invalid={!!errors.email}
                {...register("email")}
              />
              {errors.email?.message && <FieldError>{tv(errors.email.message)}</FieldError>}
            </Field>

            <Field data-invalid={!!errors.password}>
              <div className="flex items-center justify-between">
                <FieldLabel htmlFor="password">{t("password")}</FieldLabel>
                {/* Belum aktif sampai RU-051 */}
                <span aria-disabled="true" className="text-xs text-muted-foreground">
                  {t("forgotPassword")}
                </span>
              </div>
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                className="h-9 shadow-xs dark:bg-transparent"
                aria-invalid={!!errors.password}
                {...register("password")}
              />
              {errors.password?.message && <FieldError>{tv(errors.password.message)}</FieldError>}
            </Field>

            <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
              {isLoading ? t("loading") : t("login")}
            </Button>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
