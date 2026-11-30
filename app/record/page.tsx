import type { Metadata } from "next";
import Link from "next/link";
import { PublicPage } from "@/components/marketing";

export const metadata: Metadata = { title: "Record" };

export default function RecordPage() {
  return (
    <PublicPage
      eyebrow="02 · Record"
      title="The click is written down, then the visitor is sent on."
      intro={<p>A tracking link looks like https://trakivo.co/t/CODE. CODE is created in the desk. Smart links use /s/CODE and can rotate more than one offer.</p>}
    >
      <h2>Ordinary links</h2>
      <p>With no Google parameters, the response is HTTPS and HTTP 302. The Location is the landing page saved on the offer. Trakivo does not show a page of its own, and it does not read a destination out of a free-form url parameter. Caps, country, device, and schedule are decided before that hop.</p>
      <h2>What rides on the link</h2>
      <p>sub1 to sub10, source, and p1 are stored. gclid, creative, device, and the Google campaign id are stored when they are present. The offer URL may contain click_id, affiliate_id, offer_id, source, and sub1 to sub10. The parameter list, including the Google template, is in the <Link href="/click-tracker">redirect specification</Link>.</p>
      <h2>Google Ads</h2>
      <p>If force_transparent=true is listed before redirection_url, the 302 Location is that landing address after one decode. Trakivo may add only click_id and campaign_id. The offer URL is not used. A bad target, a private address, or an uncertified nested tracker returns HTTP 400. Reviewers and visitors take the same hop. Redirects send Cache-Control: no-store and do not set a cookie. Responses send Strict-Transport-Security.</p>
    </PublicPage>
  );
}
