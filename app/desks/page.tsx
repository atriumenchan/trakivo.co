import type { Metadata } from "next";
import { PublicPage } from "@/components/marketing";

export const metadata: Metadata = { title: "Desks" };

export default function DesksPage() {
  return (
    <PublicPage
      eyebrow="07 · Desks"
      title="Three sign-ins. Three different books."
      intro={<p>Accounts are created by the desk. There is no public registration. Each person sees the rows their role is allowed to see.</p>}
    >
      <h2>Admin</h2>
      <p>The admin desk creates advertisers, affiliates, and offers, approves access, sets caps, schedules, targeting, and fraud rules, reads every click and conversion, builds statements, and keeps the Google Ads notes. The navigation is The book, The record, The house, The accounts, and The rules.</p>
      <h2>Affiliate</h2>
      <p>The publisher desk lists offers that are open or approved, the publisher’s conversions, flagged traffic, balance, and statements, and the URL where Trakivo should send their postback.</p>
      <h2>Advertiser</h2>
      <p>The advertiser desk lists that advertiser’s offers, pending conversions, flagged traffic on those offers, and the private postback URL to place on the landing side.</p>
      <h2>Asking for access</h2>
      <p>Write to <a href="mailto:marketing@trakivo.co">marketing@trakivo.co</a>. Development sign-in exists for the local desk and must be rotated before any public launch. The legal entity name is still pending.</p>
    </PublicPage>
  );
}
