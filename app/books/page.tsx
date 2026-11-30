import type { Metadata } from "next";
import { PublicPage } from "@/components/marketing";

export const metadata: Metadata = { title: "Books" };

export default function BooksPage() {
  return (
    <PublicPage
      eyebrow="04 · Books"
      title="A report is the same rows, grouped."
      intro={<p>Reports run in IST. Fraud and blocked clicks are left out. Only approved conversions count toward conversions, revenue, payout, and profit.</p>}
    >
      <h2>How a book can be grouped</h2>
      <p>The same range can be grouped by hour, day, month, offer, affiliate, advertiser, goal, country, device, operating system, or source. Filters cover offer, affiliate, advertiser, and country. Quick ranges cover today, yesterday, the last 7 days, the last 30 days, this month, and last month.</p>
      <h2>What each row carries</h2>
      <p>Clicks, conversions, conversion rate, EPC, revenue, payout, and profit. Profit is revenue minus payout. EPC is revenue per click. A row opens to the clicks and conversions behind it. One click opens to the fields stored on that hit and the postbacks logged against it.</p>
      <h2>Exports</h2>
      <p>Report, conversion, and click CSV files follow the filters on the screen. They are not a second set of numbers.</p>
    </PublicPage>
  );
}
