import type { Metadata } from "next";
import { PublicPage } from "@/components/marketing";

export const metadata: Metadata = { title: "Statements" };

export default function StatementsPage() {
  return (
    <PublicPage
      eyebrow="05 · Statements"
      title="A payout is a batch of approved conversions."
      intro={<p>Revenue is what the advertiser owes on an approved conversion. Payout is what the affiliate is owed. Profit is the difference. Rejected, reversed, and duplicate rows do not enter the batch.</p>}
    >
      <h2>Before the batch</h2>
      <p>An offer has a default payout and revenue, and goals can override them. An affiliate can have a custom payout on an offer. Access to an offer can be held until an admin approves it. None of that creates money by itself. Money appears when a matched conversion is approved.</p>
      <h2>The batch</h2>
      <p>An admin builds a statement from approved conversions that are not already on a paid statement. The affiliate sees their balance and the statement. Marking a statement paid is a desk action. A reversal is refused once the statement is paid.</p>
      <h2>What you will not see invented</h2>
      <p>The public site does not publish revenue totals. The signed-in book shows the totals for the account you are allowed to see, calculated from the rows in that account.</p>
    </PublicPage>
  );
}
