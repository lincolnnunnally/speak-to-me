import { pageMetadata } from "@/lib/seo";
import { LegalPage, type LegalSection } from "@/components/LegalPage";

export const metadata = pageMetadata(
  "/terms",
  "Terms of Use | Speak to Me",
  "The terms for using Speak to Me: daily verse, Bible reading, questions and a private journal, and where to turn in a crisis.",
);

const INTRO = [
  "Speak to Me is operated by United Under God, Inc., a Georgia nonprofit corporation.",
  "By using Speak to Me, you agree to these terms.",
];

const SECTIONS: LegalSection[] = [
  {
    heading: "What this is",
    paragraphs: [
      "Speak to Me is a quiet place to read the Bible and write a response. It is not counseling, medical care or a replacement for your church or pastor.",
    ],
  },
  {
    heading: "If you are in crisis",
    paragraphs: [
      "No one is watching your journal. If you write that you are in danger, we will not see it.",
    ],
    items: [
      "If you or someone else is in immediate danger, call 911.",
      "988 Suicide & Crisis Lifeline: call or text 988 in the U.S.",
      "Crisis Text Line: text HOME to 741741.",
    ],
  },
  {
    heading: "Your journal",
    paragraphs: [
      "What you write is yours. Keep your password to yourself, and keep a copy of anything you cannot afford to lose.",
    ],
  },
  {
    heading: "Bible text",
    paragraphs: [
      "Bible passages come from outside services and translations named on the page. If a passage looks wrong, check it against a printed Bible and tell us.",
    ],
  },
  {
    heading: "No guarantees",
    paragraphs: [
      "Speak to Me is provided \"as is\". We work to keep it running and correct, but we cannot promise it will always be available or free of mistakes.",
    ],
  },
  {
    heading: "Changes",
    paragraphs: [
      "If these terms change, we will post the new version here with a new date.",
    ],
  },
];

export default function TermsPage() {
  return <LegalPage title="Terms of Use" intro={INTRO} sections={SECTIONS} other="privacy" />;
}
