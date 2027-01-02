import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { KbachFlourish } from "@/components/ui/kbach-pattern";

export function SiteFooter() {
  const t = useTranslations("nav");

  return (
    <footer className="relative isolate overflow-hidden bg-brand-navy text-white/80">
      <div className="h-1 w-full bg-gradient-to-r from-brand-blue via-brand-teal to-brand-gold" />

      {/* Decorative kbach ornament: one large shape, heavily blurred into a
          soft glow (the same blur-3xl blob language used in the site's
          hero sections) instead of a crisp repeating print — reads as
          ambient background, not a pattern, and just drifts gently. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-0 overflow-hidden">
        <KbachFlourish className="absolute -bottom-24 -right-16 h-[28rem] w-[28rem] text-brand-teal/15 blur-3xl motion-safe:animate-float" />
      </div>

      {/* Logo + three link columns in one row; on phones the logo takes its own row above the columns */}
      <div className="section relative z-10 grid grid-cols-3 gap-x-6 gap-y-10 py-16 sm:grid-cols-4 sm:gap-10">
        <div className="col-span-3 sm:col-span-1">
          <Image
            src="/brand/logo-white.png"
            alt="JCI Phnom Penh"
            width={1100}
            height={500}
            className="h-9 w-auto"
          />
        </div>

        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-brand-gold/90">{t("about")}</p>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/about" className="inline-block transition-colors hover:text-brand-teal">
                {t("about")}
              </Link>
            </li>
            <li>
              <Link href="/about/jci-cambodia" className="inline-block transition-colors hover:text-brand-teal">
                {t("jciCambodia")}
              </Link>
            </li>
            <li>
              <Link href="/members" className="inline-block transition-colors hover:text-brand-teal">
                {t("members")}
              </Link>
            </li>
            <li>
              <Link href="/projects" className="inline-block transition-colors hover:text-brand-teal">
                {t("projects")}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-brand-gold/90">
            {t("eventsAndNews")}
          </p>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/events" className="inline-block transition-colors hover:text-brand-teal">
                {t("events")}
              </Link>
            </li>
            <li>
              <Link href="/news" className="inline-block transition-colors hover:text-brand-teal">
                {t("news")}
              </Link>
            </li>
            <li>
              <Link href="/contact" className="inline-block transition-colors hover:text-brand-teal">
                {t("contact")}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-brand-gold/90">{t("join")}</p>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/join" className="inline-block transition-colors hover:text-brand-teal">
                {t("join")}
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="section relative z-10 flex items-center border-t border-white/10 py-6 text-xs text-white/50">
        © {new Date().getFullYear()} JCI Phnom Penh. All rights reserved.
      </div>
    </footer>
  );
}
