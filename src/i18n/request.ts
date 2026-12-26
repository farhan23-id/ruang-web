import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";
import * as rootParams from "next/root-params";
import idMessages from "../../messages/id.json";
import { mergeMessages, type Messages } from "./merge-messages";
import { routing } from "./routing";

export default getRequestConfig(async ({ locale }) => {
  if (!locale) {
    const value = await rootParams.locale();
    if (!hasLocale(routing.locales, value)) notFound();
    locale = value;
  }

  const localeMessages: Messages = (await import(`../../messages/${locale}.json`)).default;

  return { locale, messages: mergeMessages(idMessages, localeMessages) };
});
