"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { setLocale } from "@/app/actions/set-locale";
import type { Locale } from "@/lib/locale";

type Props = {
  locale: Locale;
  labels: { aria: string; hr: string; en: string };
};

export function LanguageSwitcher({ locale, labels }: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function select(next: Locale) {
    if (next === locale || pending) return;
    startTransition(async () => {
      await setLocale(next);
      router.refresh();
    });
  }

  return (
    <div
      role="group"
      aria-label={labels.aria}
      className="flex shrink-0 items-center rounded-full border border-white/15 bg-white/[0.04] p-0.5 text-[10px] font-semibold uppercase tracking-wide sm:text-xs"
    >
      <button
        type="button"
        onClick={() => select("hr")}
        disabled={pending}
        className={`rounded-full px-2 py-1 transition sm:px-2.5 ${
          locale === "hr" ? "bg-white/15 text-white shadow-sm" : "text-zinc-500 hover:text-zinc-300"
        }`}
      >
        {labels.hr}
      </button>
      <button
        type="button"
        onClick={() => select("en")}
        disabled={pending}
        className={`rounded-full px-2 py-1 transition sm:px-2.5 ${
          locale === "en" ? "bg-white/15 text-white shadow-sm" : "text-zinc-500 hover:text-zinc-300"
        }`}
      >
        {labels.en}
      </button>
    </div>
  );
}
