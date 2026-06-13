import { getRequestConfig } from 'next-intl/server';
import { headers } from 'next/headers';

const locales = ['es', 'en'] as const;
type Locale = (typeof locales)[number];

const defaultLocale: Locale = 'es';

const messagesMap = {
  es: () => import('../../app/messages/es.json'),
  en: () => import('../../app/messages/en.json'),
};

export default getRequestConfig(async () => {
  const headerList = await headers();

  const locale =
    headerList.get("x-next-intl-locale") ?? defaultLocale;

  const resolvedLocale: Locale =
    locales.includes(locale as Locale) ? (locale as Locale) : defaultLocale;

  const messages =
    (await messagesMap[resolvedLocale]()).default;

  return {
    locale: resolvedLocale,
    messages
  };
});