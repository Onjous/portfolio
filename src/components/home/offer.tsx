import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { site } from "@/config/site";
import { homePath, type Locale } from "@/i18n/config";
import { dictionary } from "@/i18n/dictionary";
import { Reveal, RevealLines } from "@/components/ui/reveal";

/** The one concrete offer: a website redesign with a clear starting price. */
export function Offer({ lang }: { lang: Locale }) {
  const t = dictionary[lang].offer;

  return (
    <section id="oferta" aria-labelledby="oferta-title" className="px-gutter border-t border-line py-28 md:py-44">
      <div className="mb-16 grid grid-cols-1 gap-8 md:mb-24 md:grid-cols-12">
        <p className="eyebrow text-mute md:col-span-3">{t.label}</p>
        <RevealLines
          as="h2"
          id="oferta-title"
          className="display text-[12vw] md:col-span-9 md:text-[7vw]"
          lines={[
            t.title.a,
            <>
              <span className="serif-italic uppercase">{t.title.accent}</span>{" "}
              <span className="text-lime">{site.priceFrom}</span>
            </>,
          ]}
        />
        <Reveal className="md:col-span-6 md:col-start-4" delay={0.1}>
          <p className="text-lg text-bone/80 text-balance md:text-xl">{t.lead}</p>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 gap-12 border-t border-line pt-10 md:grid-cols-12 md:pt-14">
        <Reveal className="md:col-span-5 md:col-start-4">
          <h3 className="eyebrow mb-6 text-mute">{t.includesTitle}</h3>
          <ul className="space-y-4">
            {t.includes.map((item) => (
              <li key={item} className="flex items-start gap-3 text-lg leading-snug">
                <Check className="mt-1 size-4 shrink-0 text-lime" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="md:col-span-4" delay={0.08}>
          <h3 className="eyebrow mb-6 text-mute">{t.stepsTitle}</h3>
          <ol className="space-y-5">
            {t.steps.map((step, i) => (
              <li key={step} className="grid grid-cols-[2rem_1fr] gap-2 text-bone/80">
                <span className="eyebrow pt-1 text-lime">0{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm text-mute">{t.note}</p>
          <Link
            href={homePath(lang, "kontakt")}
            className="group mt-8 inline-flex items-center gap-3 rounded-full bg-lime px-6 py-3.5 text-sm font-medium text-ink transition-transform hover:-translate-y-0.5"
          >
            {t.cta}
            <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
