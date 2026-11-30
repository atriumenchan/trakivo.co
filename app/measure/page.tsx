import type { Metadata } from "next";
import { PublicPage } from "@/components/marketing";

export const metadata: Metadata = { title: "Measure" };

export default function MeasurePage() {
  return (
    <PublicPage
      eyebrow="01 · Measure"
      title="The desk measures the line from click to payout."
      intro={<p>Trakivo is invite-only. It is a book of record for performance campaigns, not a directory of offers and not a place to buy traffic.</p>}
    >
      <h2>What is recorded</h2>
      <p>A click stores an id, a time, an IP address, a user agent, device and operating system, the referrer, country, city and ISP when a lookup returns them, and the parameters on the link. A conversion stores the click id, the advertiser transaction id, the goal, the status, the payout, the revenue, and the time. Reports are built from those rows.</p>
      <h2>What is left out of the totals</h2>
      <p>Fraud and blocked clicks are kept, and they are visible, but they are not included in report totals. Rejected conversions stay on the record at zero. Only an approved conversion enters a statement. Profit on a report row is revenue minus payout for those approved conversions.</p>
      <h2>What this is not</h2>
      <p>Trakivo does not sell click data. It does not offer public sign-up. It does not claim Google certification. The legal entity behind trakivo.co is not confirmed yet and will be named here when it is. Questions go to marketing@trakivo.co.</p>
    </PublicPage>
  );
}
