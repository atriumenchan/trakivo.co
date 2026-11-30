import type { Metadata } from "next";
import { PublicPage } from "@/components/marketing";

export const metadata: Metadata = { title: "Quality" };

export default function QualityPage() {
  return (
    <PublicPage
      eyebrow="06 · Quality"
      title="A bad click is kept, and it is kept out of the money."
      intro={<p>Rules run on the click and on the conversion. Each rule can flag, reject, or flag and pause the publisher. Flagged and blocked rows remain visible to the desk, the affiliate, and the advertiser who is allowed to see them.</p>}
    >
      <h2>On the click</h2>
      <p>Known bot and crawler user agents are caught. A burst of clicks from one IP on one offer inside a time window is caught. An IP on the block list never reaches the advertiser. A datacenter or hosting address, judged from the network lookup, can be flagged. The first such click is marked and left out of the totals. A repeat from that IP inside the memory window follows the rule’s action.</p>
      <h2>Google’s own checkers</h2>
      <p>AdsBot-Google, Googlebot, and the other Google crawlers used to review ads are not rejected. They are flagged so a review does not get a different destination from a visitor. That is the opposite of cloaking.</p>
      <h2>On the conversion</h2>
      <p>A repeated transaction id is not paid twice. An optional rule can flag or reject when an affiliate’s conversion rate on an offer runs past a threshold. Click expiry limits how late a postback can still match.</p>
      <h2>On the redirect</h2>
      <p>Targets are validated. Private network addresses are rejected. Nested trackers that are not on the certification list are rejected. The only click domain configured for this application is trakivo.co.</p>
    </PublicPage>
  );
}
