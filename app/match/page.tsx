import type { Metadata } from "next";
import { PublicPage } from "@/components/marketing";

export const metadata: Metadata = { title: "Match" };

export default function MatchPage() {
  return (
    <PublicPage
      eyebrow="03 · Match"
      title="A conversion counts only when it finds its click."
      intro={<p>Each advertiser has a private postback URL. The advertiser calls it when a visitor converts. Postbacks are not click URLs.</p>}
    >
      <h2>The call</h2>
      <p>GET and POST both work. Form and JSON bodies accept the same names. The usual query is click_id, txid, goal, payout, revenue, and status. clickid, cid, transaction_id, and trans_id are accepted as aliases. click_id is the id Trakivo added on the landing URL. txid is the advertiser’s order id.</p>
      <h2>The match</h2>
      <p>Trakivo finds the click, attaches the conversion to that click’s offer and affiliate, and applies the goal payout. The postback is logged with the response. If the affiliate has a postback URL of their own, it is called after a counted conversion.</p>
      <h2>The duplicate</h2>
      <p>A transaction id is recorded once per offer. Sending the same txid again is logged and answered, and it does not create a second conversion or a second payout. An unknown click id is not turned into a paid conversion.</p>
    </PublicPage>
  );
}
