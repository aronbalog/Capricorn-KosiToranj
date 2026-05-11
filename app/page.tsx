import { cookies } from "next/headers";
import { HomePage } from "@/components/home-page";
import { dictionaries } from "@/lib/dictionaries";
import { LOCALE_COOKIE, parseLocale } from "@/lib/locale";

export default async function Home() {
  const cookieStore = await cookies();
  const locale = parseLocale(cookieStore.get(LOCALE_COOKIE)?.value);
  const dict = dictionaries[locale];

  return <HomePage dict={dict} locale={locale} />;
}
