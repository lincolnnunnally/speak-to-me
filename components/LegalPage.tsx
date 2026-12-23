import Link from "next/link";
import { FeatureLinks } from "@/components/FeatureLinks";

export const LEGAL_UPDATED = "December 23, 2026";
const CONTACT = "lincoln@unitedundergod.org";

export type LegalSection = { heading: string; paragraphs?: string[]; items?: string[] };

/** Shared layout for /privacy and /terms. Keep the words true to what the app does today. */
export function LegalPage({
  title,
  intro,
  sections,
  other,
}: {
  title: string;
  intro: string[];
  sections: LegalSection[];
  other: "privacy" | "terms";
}) {
  return (
    <main className="min-h-screen bg-cream text-ink">
      <div className="max-w-2xl mx-auto px-5 pt-8 pb-20">
      <Link href="/" className="font-serif text-lg tracking-tight">
        Speak to Me
      </Link>
      <h1 className="text-3xl font-serif tracking-tight mt-8">{title}</h1>
      <p className="text-sm text-soft mt-2">Last updated {LEGAL_UPDATED}</p>
      {intro.map((text) => (
        <p key={text} className="mt-3 leading-relaxed">
          {text}
        </p>
      ))}
      {sections.map((s) => (
        <section key={s.heading} className="mt-8">
          <h2 className="text-lg font-medium text-accent">{s.heading}</h2>
          {s.paragraphs?.map((text) => (
            <p key={text} className="mt-3 leading-relaxed">
              {text}
            </p>
          ))}
          {s.items ? (
            <ul className="mt-3 list-disc pl-5 space-y-2 leading-relaxed">
              {s.items.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
      <section className="mt-8">
        <h2 className="text-lg font-medium text-accent">Contact</h2>
        <p className="mt-3 leading-relaxed">
          Write to{" "}
          <a className="text-accent underline underline-offset-2" href={`mailto:${CONTACT}`}>
            {CONTACT}
          </a>
          . See also our{" "}
          {other === "privacy" ? (
            <Link href="/privacy" className="text-accent underline underline-offset-2">Privacy Policy</Link>
          ) : (
            <Link href="/terms" className="text-accent underline underline-offset-2">Terms of Use</Link>
          )}
          .
        </p>
      </section>
      <FeatureLinks />
      </div>
    </main>
  );
}
