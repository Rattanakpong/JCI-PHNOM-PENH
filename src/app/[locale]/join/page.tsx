import { getTranslations, setRequestLocale } from "next-intl/server";
import { JoinHero } from "@/components/membership/join-hero";
import { MembershipApplicationForm } from "@/components/membership/membership-application-form";

export default async function JoinPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("joinPage");

  return (
    <>
      <JoinHero eyebrow={t("eyebrow")} title={t("title")} description={t("description")} />
      <section className="section relative z-10 -mt-14 pb-20 sm:pb-28">
        <div className="mx-auto max-w-3xl">
          <MembershipApplicationForm />
        </div>
      </section>
    </>
  );
}
