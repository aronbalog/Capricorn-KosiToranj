import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/locale";
import { LanguageSwitcher } from "@/components/language-switcher";

const INSTAGRAM = "https://www.instagram.com/kosi_toranj_rijeka/";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Pul%20Vele%20Crikve%201%2C%2051000%20Rijeka%2C%20Croatia";
const PHONE_E164 = "+385994941026";
const PHONE_DISPLAY = "+385 99 494 1026";

function WaveDecoration({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1200 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M0 60C200 20 400 100 600 60C800 20 1000 100 1200 60V120H0V60Z"
        className="fill-white/[0.03]"
      />
      <path
        d="M0 80C180 40 420 100 600 75C780 50 1020 95 1200 70"
        stroke="url(#w1)"
        strokeWidth="1.2"
      />
      <path
        d="M0 95C220 55 380 115 600 88C820 62 980 108 1200 85"
        stroke="url(#w2)"
        strokeWidth="0.8"
        opacity="0.6"
      />
      <defs>
        <linearGradient id="w1" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ff5c1a" stopOpacity="0.5" />
          <stop offset="0.5" stopColor="#22d3ee" stopOpacity="0.35" />
          <stop offset="1" stopColor="#ff5c1a" stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id="w2" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#22d3ee" stopOpacity="0.25" />
          <stop offset="1" stopColor="#ff5c1a" stopOpacity="0.2" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function HomePage({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const year = new Date().getFullYear();

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-void/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-6">
          <Link href="#" className="group flex min-w-0 flex-col leading-tight">
            <span className="font-display text-sm font-bold tracking-[0.2em] text-white sm:text-base">
              KOSI TORANJ
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.35em] text-zinc-500 sm:text-xs">
              {dict.brandSub}
            </span>
          </Link>
          <nav className="hidden items-center gap-8 md:flex" aria-label={dict.navAriaPrimary}>
            {dict.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-zinc-400 transition hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
            <LanguageSwitcher locale={locale} labels={dict.langSwitcher} />
            <Link
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel glow-ion rounded-full px-2.5 py-1.5 text-xs font-medium text-ion transition hover:border-ion/40 hover:text-white sm:px-4 sm:text-sm"
            >
              {dict.instagram}
            </Link>
            <Link
              href="#visit"
              className="rounded-full bg-gradient-to-r from-ember to-ember-dim px-2.5 py-1.5 text-xs font-semibold text-white shadow-lg shadow-ember/30 transition hover:shadow-[0_0_28px_rgba(255,92,26,0.45)] sm:px-4 sm:text-sm"
            >
              {dict.visitCta}
            </Link>
          </div>
        </div>
        <nav className="flex border-t border-white/5 px-2 py-2 md:hidden" aria-label={dict.navAriaSections}>
          <div className="flex w-full justify-between gap-1 overflow-x-auto text-[11px]">
            {dict.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="shrink-0 rounded-full border border-white/10 px-2.5 py-1 text-zinc-400"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </header>

      <main>
        <section className="relative min-h-[100dvh] overflow-hidden pt-24 md:pt-28">
          <div className="absolute inset-0">
            <Image
              src="/images/interior-bar.png"
              alt=""
              fill
              priority
              className="object-cover object-center opacity-50"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-void via-void/85 to-void" />
            <div className="absolute inset-0 bg-gradient-to-r from-void via-transparent to-void/90" />
            <div className="grid-fade pointer-events-none absolute inset-0" />
          </div>

          <div className="pointer-events-none absolute -right-20 top-1/3 h-72 w-72 rounded-full bg-ember/20 blur-[100px] animate-pulse-glow" />
          <div className="pointer-events-none absolute -left-16 bottom-1/4 h-56 w-56 rounded-full bg-ion/15 blur-[90px]" />

          <div className="relative z-10 mx-auto flex max-w-6xl flex-col justify-center px-4 pb-24 pt-8 sm:px-6 md:min-h-[calc(100dvh-5rem)] md:pb-32">
            <p className="mb-4 max-w-xl text-xs font-medium uppercase tracking-[0.4em] text-zinc-500 sm:text-sm">
              {dict.hero.location}
            </p>
            <h1 className="font-display text-4xl font-extrabold leading-[0.95] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl">
              {locale === "hr" ? (
                <>
                  <span>{dict.hero.titleCoffee}</span>{" "}
                  <span className="bg-gradient-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
                    {dict.hero.titleLounge}
                  </span>
                </>
              ) : (
                <>
                  <span className="block">{dict.hero.titleCoffee}</span>
                  <span className="mt-1 block bg-gradient-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
                    {dict.hero.titleLounge}
                  </span>
                </>
              )}
            </h1>
            <p className="font-accent mt-4 text-2xl text-zinc-300 sm:text-3xl md:text-4xl">{dict.hero.tagline}</p>
            <p className="mt-6 max-w-lg text-sm leading-relaxed text-mist sm:text-base">{dict.hero.body}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="#gallery"
                className="glass-panel rounded-full px-6 py-3 text-sm font-semibold text-white transition hover:border-white/20"
              >
                {dict.hero.exploreSpace}
              </Link>
              <Link
                href={INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-ember/40 bg-ember/10 px-6 py-3 text-sm font-semibold text-ember transition hover:border-ember/60 hover:shadow-[0_0_24px_rgba(255,92,26,0.35)]"
              >
                {dict.hero.instagramHandle}
              </Link>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 z-10">
            <WaveDecoration className="w-full animate-float-line" />
          </div>
        </section>

        <section id="about" className="relative scroll-mt-28 border-t border-white/5 py-20 sm:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">{dict.about.title}</h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">{dict.about.body}</p>
              <ul className="mt-8 space-y-4 text-sm text-zinc-300">
                <li className="flex gap-3">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-ember shadow-lg shadow-ember/50" />
                  {dict.about.bullets[0]}
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-ion shadow-lg shadow-ion/40" />
                  {dict.about.bullets[1]}
                </li>
                <li className="flex gap-3">
                  <span
                    className="mt-1 h-2 w-2 shrink-0 bg-zinc-500"
                    style={{ clipPath: "polygon(0 0, 100% 50%, 0 100%)" }}
                  />
                  {dict.about.bullets[2]}
                </li>
              </ul>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/50">
              <Image
                src="/images/interior-detail.png"
                alt={dict.about.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                quality={90}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-void/40 via-transparent to-ion/10" />
            </div>
          </div>
        </section>

        <section
          id="excellence"
          className="relative scroll-mt-28 border-t border-white/5 bg-gradient-to-b from-surface/50 to-void py-20 sm:py-28"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="glass-panel overflow-hidden rounded-3xl border-white/10 md:grid md:grid-cols-2">
              <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[320px]">
                <Image
                  src="/images/hausbrandt-excellence.png"
                  alt={dict.excellence.imageAlt}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-transparent md:bg-gradient-to-r" />
              </div>
              <div className="flex flex-col justify-center p-8 sm:p-10 md:p-12">
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-ember">{dict.excellence.brand}</p>
                <h2 className="font-display mt-3 text-3xl font-bold text-white sm:text-4xl">{dict.excellence.title}</h2>
                <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">{dict.excellence.body}</p>
                <p className="mt-4 text-xs text-zinc-600">{dict.excellence.note}</p>
              </div>
            </div>
          </div>
        </section>

        <section id="gallery" className="relative scroll-mt-28 border-t border-white/5 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">{dict.gallery.title}</h2>
                <p className="mt-2 max-w-md text-sm text-zinc-500">{dict.gallery.subtitle}</p>
              </div>
              <Link
                href={INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 text-sm font-medium text-ion hover:underline sm:mt-0"
              >
                {dict.gallery.moreInstagram}
              </Link>
            </div>
            <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {dict.gallery.items.map((item, i) => (
                <figure
                  key={item.src}
                  className={`group relative overflow-hidden rounded-xl border border-white/10 bg-zinc-900/50 ${
                    i === 0 ? "sm:col-span-2 lg:col-span-2 lg:row-span-1" : ""
                  }`}
                >
                  <div className={i === 0 ? "aspect-[21/9] sm:aspect-[2.4/1]" : "aspect-[4/3]"}>
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      className="object-cover transition duration-700 group-hover:scale-[1.03]"
                      sizes={i === 0 ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 1024px) 100vw, 33vw"}
                    />
                  </div>
                  <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-void/90 to-transparent p-4 opacity-0 transition group-hover:opacity-100">
                    <span className="text-xs text-zinc-300">{item.alt}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="visit" className="relative scroll-mt-28 border-t border-white/5 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="glass-panel glow-ember overflow-hidden rounded-3xl border-ember/20 p-8 sm:p-12 md:grid md:grid-cols-2 md:gap-12 md:p-14">
              <div>
                <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">{dict.visit.title}</h2>
                <address className="mt-6 text-sm not-italic leading-relaxed text-zinc-300 sm:text-base">
                  <span className="block font-semibold text-white">{dict.visit.addressName}</span>
                  {dict.visit.addressStreet}
                  <br />
                  {dict.visit.addressCity}
                </address>
                <p className="mt-4 text-sm text-zinc-500">{dict.visit.body}</p>
                <a
                  href={`tel:${PHONE_E164}`}
                  className="mt-6 inline-flex text-sm font-medium text-ion hover:underline"
                >
                  {PHONE_DISPLAY}
                </a>
              </div>
              <div className="mt-10 flex flex-col gap-3 md:mt-0 md:justify-center">
                <Link
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-white/15 bg-white/5 px-6 py-4 text-center text-sm font-semibold text-white transition hover:border-white/25 hover:bg-white/10"
                >
                  {dict.visit.openMaps}
                </Link>
                <Link
                  href={INSTAGRAM}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-gradient-to-r from-ember to-orange-600 px-6 py-4 text-center text-sm font-semibold text-white shadow-lg shadow-ember/25 transition hover:opacity-95"
                >
                  {dict.visit.followInstagram}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
          <div>
            <p className="font-display text-sm font-bold tracking-widest text-white">KOSI TORANJ</p>
            <p className="mt-1 text-xs text-zinc-600">
              © {year} {dict.footer.copyright}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-zinc-500">
            <Link href={INSTAGRAM} className="hover:text-white" target="_blank" rel="noopener noreferrer">
              {dict.footer.instagram}
            </Link>
            <span className="text-zinc-700">·</span>
            <Link href={MAPS_URL} className="hover:text-white" target="_blank" rel="noopener noreferrer">
              {dict.footer.maps}
            </Link>
            <span className="text-zinc-700">·</span>
            <a href={`tel:${PHONE_E164}`} className="hover:text-white">
              {PHONE_DISPLAY}
            </a>
            <span className="text-zinc-700">·</span>
            <Link href="#about" className="hover:text-white">
              {dict.footer.top}
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
