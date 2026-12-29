"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { isAuthError } from "@supabase/supabase-js";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useRouter } from "@/i18n/navigation";
import { useRegister } from "../hooks";
import { getSafeNext } from "../redirect";
import { registerSchema, type RegisterInput } from "../schemas";

const fields = [
  { name: "fullName", type: "text", autoComplete: "name" },
  { name: "email", type: "email", autoComplete: "email" },
  { name: "password", type: "password", autoComplete: "new-password" },
  { name: "confirmPassword", type: "password", autoComplete: "new-password" },
] as const;

export function RegisterForm() {
  const t = useTranslations("auth");
  const tv = useTranslations("validation");
  const router = useRouter();
  const { mutate, data, isPending, isSuccess } = useRegister();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: { fullName: "", email: "", password: "", confirmPassword: "" },
  });

  const onSubmit = (values: RegisterInput) => {
    mutate(values, {
      onSuccess: (result) => {
        if (result !== "signed-in") return;
        const next = new URLSearchParams(window.location.search).get("next");
        router.replace(getSafeNext(next, window.location.origin));
      },
      onError: (error) => {
        const code = isAuthError(error) ? error.code : undefined;
        if (code === "user_already_exists") toast.error(t("errors.emailTaken"));
        else if (code === "weak_password") toast.error(t("errors.weakPassword"));
        else toast.error(t("errors.registerFailed"));
      },
    });
  };

  if (data === "check-email") {
    return (
      <Card className="py-6 dark:bg-background">
        <CardContent className="px-6">
          <p role="status">{t("checkEmail")}</p>
        </CardContent>
      </Card>
    );
  }

  const isLoading = isPending || isSuccess;

  return (
    <Card className="py-6 dark:bg-background">
      <CardContent className="px-6">
        <form method="post" onSubmit={handleSubmit(onSubmit)} noValidate>
          <FieldGroup>
            {fields.map(({ name, type, autoComplete }) => {
              const message = errors[name]?.message;
              return (
                <Field key={name} data-invalid={!!message}>
                  <FieldLabel htmlFor={name}>{t(name)}</FieldLabel>
                  <Input
                    id={name}
                    type={type}
                    autoComplete={autoComplete}
                    className="h-9 shadow-xs dark:bg-transparent"
                    aria-invalid={!!message}
                    {...register(name)}
                  />
                  {message && <FieldError>{tv(message)}</FieldError>}
                </Field>
              );
            })}
            <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
              {isLoading ? t("loading") : t("register")}
            </Button>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
