"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Phone } from "lucide-react";
import { site } from "@/config/site";
import { Reveal, RevealLines } from "@/components/ui/reveal";
import { useLang } from "@/i18n/lang-context";

export function Contact() {
  const { t } = useLang();

  return (
    <section id="kontakt" aria-labelledby="kontakt-title" className="px-gutter relative overflow-hidden border-t border-line pt-28 pb-24 md:pt-44 md:pb-36">
      <p className="eyebrow mb-10 text-mute md:mb-14">{t.contact.label}</p>

      <RevealLines
        as="h2"
        id="kontakt-title"
        className="display text-[12.4vw] lg:text-[10.4vw]"
        lines={[
          t.contact.title.a,
          <>
            {t.contact.title.b} <span className="serif-italic text-[1.1em] uppercase text-lime">{t.contact.title.accent}</span>
          </>,
        ]}
      />

      <div className="mt-16 grid grid-cols-1 items-start gap-14 md:mt-24 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <p className="text-lg text-bone/80 text-balance md:text-xl">{t.contact.lead}</p>

          <div className="mt-10 space-y-8">
            <div>
              <p className="eyebrow mb-3 text-mute">{t.contact.emailLabel}</p>
              <EmailLine email={site.email} copy={t.contact.copy} copied={t.contact.copied} />
            </div>
            {site.phone && (
              <div>
                <p className="eyebrow mb-3 text-mute">{t.contact.phoneLabel}</p>
                <a href={site.phone.href} className="inline-flex items-center gap-3 text-xl font-medium tracking-tight hover:text-lime sm:text-2xl md:text-3xl">
                  <Phone className="size-5 text-lime" aria-hidden="true" />
                  {site.phone.display}
                </a>
              </div>
            )}
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {site.socials.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1 text-bone/80 hover:text-lime">
                    {s.label}
                    <span className="sr-only"> {t.common.newTab}</span>
                    <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal className="md:col-span-6 md:col-start-7" delay={0.08}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}

/**
 * With NEXT_PUBLIC_WEB3FORMS_KEY set, submissions are delivered to the studio's
 * inbox by Web3Forms (no own backend needed). Without the key the form falls
 * back to composing an e-mail in the visitor's mail app (mailto).
 */
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

function ContactForm() {
  const { t } = useLang();
  const f = t.contact.form;
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const field =
    "w-full rounded-[3px] border border-line bg-transparent px-4 py-3 text-bone placeholder:text-mute/70 transition-colors focus:border-lime focus:outline-none";

  if (status === "sent") {
    return (
      <div role="status" className="rounded-[3px] border border-lime/50 p-6 md:p-8">
        <Check className="size-6 text-lime" aria-hidden="true" />
        <p className="mt-4 text-2xl font-medium tracking-tight">{f.sentTitle}</p>
        <p className="mt-2 text-bone/70">{f.sentText}</p>
      </div>
    );
  }

  return (
    <form
      className="rounded-[3px] border border-line p-6 md:p-8"
      onSubmit={async (e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        if (String(data.get("botcheck") ?? "")) return;
        const name = String(data.get("name") ?? "").trim();
        const email = String(data.get("email") ?? "").trim();
        const company = String(data.get("company") ?? "").trim();
        const message = String(data.get("message") ?? "").trim();
        const subject = `${f.subject}${company || name}`;

        if (!WEB3FORMS_KEY) {
          const body = [message, "", `— ${name}`, email, company].filter((l, i) => l || i === 1).join("\n");
          window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
          return;
        }

        setStatus("sending");
        try {
          const res = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              access_key: WEB3FORMS_KEY,
              subject,
              from_name: `${site.name} — formularz`,
              name,
              email,
              replyto: email,
              company,
              message,
            }),
          });
          const json = (await res.json().catch(() => null)) as { success?: boolean } | null;
          setStatus(res.ok && json?.success ? "sent" : "error");
        } catch {
          setStatus("error");
        }
      }}
    >
      <p className="eyebrow mb-6 text-mute">{f.title}</p>
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="space-y-4">
        <label className="block">
          <span className="mb-2 block text-sm text-bone/80">{f.name}</span>
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm text-bone/80">{f.email}</span>
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm text-bone/80">{f.company}</span>
          <input name="company" autoComplete="organization" className={field} />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm text-bone/80">{f.message}</span>
          <textarea name="message" required rows={4} placeholder={f.messagePlaceholder} className={`${field} resize-y`} />
        </label>
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="group mt-6 inline-flex items-center gap-3 rounded-full bg-lime px-6 py-3.5 text-sm font-medium text-ink transition-transform hover:-translate-y-0.5 disabled:opacity-60"
      >
        {status === "sending" ? f.sending : f.submit}
        <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" aria-hidden="true" />
      </button>
      {status === "error" && (
        <p role="alert" className="mt-4 text-sm text-bone">
          {f.error} <a href={`mailto:${site.email}`} className="text-lime underline-offset-4 hover:underline">{site.email}</a>
        </p>
      )}
      <p className="mt-4 text-xs text-mute">{WEB3FORMS_KEY ? f.consent : f.hint}</p>
    </form>
  );
}

function EmailLine({ email, copy, copied: copiedLabel }: { email: string; copy: string; copied: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-4">
      <a href={`mailto:${email}`} className="group relative break-all text-xl font-medium tracking-tight sm:text-2xl md:text-3xl">
        {email}
        <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-100 bg-bone/40 transition-transform duration-500 ease-out-expo group-hover:origin-left group-hover:bg-lime" />
      </a>
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(email);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2000);
          } catch {
            /* clipboard unavailable — the mailto link still works */
          }
        }}
        className="eyebrow inline-flex items-center gap-2 rounded-full border border-line px-3 py-2 text-mute transition-colors hover:border-bone hover:text-bone"
      >
        {copied ? <Check className="size-3.5 text-lime" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
        <span aria-live="polite">{copied ? copiedLabel : copy}</span>
      </button>
    </div>
  );
}
