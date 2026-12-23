import { pageMetadata } from "@/lib/seo";
import { LegalPage, type LegalSection } from "@/components/LegalPage";

export const metadata = pageMetadata(
  "/privacy",
  "Privacy Policy | Speak to Me",
  "What Speak to Me keeps when you read and journal, who can see it, the anonymous reading signal, and your choices.",
);

const INTRO = [
  "Speak to Me is operated by United Under God, Inc., a Georgia nonprofit corporation.",
  "The short version: your journal is yours. Pastors never see your words.",
];

const SECTIONS: LegalSection[] = [
  {
    heading: "What we collect",
    items: [
      "Your account: email, password (kept by our sign-in system, not readable by us) and first name if you give it.",
      "Your journal: the passage, a short excerpt of it, and what you wrote. Only your account can open it in the app, and you can delete any entry.",
    ],
  },
  {
    heading: "The anonymous reading signal",
    paragraphs: [
      "When you open a passage or save a response, we send ChurchConnect the Bible reference, a general topic and a random code for your device. It never includes your name, your email or what you wrote. Pastors may see area themes built from it.",
    ],
  },
  {
    heading: "Your shared journey",
    paragraphs: [
      "When you save a response, we add a step to your shared United Under God journey, linked to your email and name. It says which passage you reflected on, not what you wrote.",
    ],
  },
  {
    heading: "Sharing",
    paragraphs: [
      "We do not sell your personal information. We use outside companies to host the app and store the data, and Bible text services receive the reference you look up. We may share information if the law requires it.",
    ],
  },
  {
    heading: "Visit counts",
    paragraphs: [
      "We count page visits. That count uses a random id kept in your browser, plus the page, the site that sent you, your country, and whether you are on a phone or a computer. It does not keep your IP address, and turning on Do Not Track in your browser stops it.",
      "Our hosting company keeps ordinary server logs, which can include your IP address, to run the site and keep it secure.",
    ],
  },
  {
    heading: "Your choices",
    paragraphs: [
      "You can ask what we hold about you, ask us to correct it, or ask us to delete it. Write to the address below.",
    ],
  },
  {
    heading: "Children",
    paragraphs: [
      "Speak to Me is not meant for children under 13, and we do not knowingly collect information from them. If you think a child has given us information, tell us and we will remove it.",
    ],
  },
  {
    heading: "Changes",
    paragraphs: [
      "If this policy changes, we will post the new version here with a new date.",
    ],
  },
];

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" intro={INTRO} sections={SECTIONS} other="terms" />;
}
