import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser, homeFor } from "@/lib/auth";
import { MarketingFooter, MarketingNav } from "@/components/marketing";

export const metadata: Metadata = {
  title: "Trakivo · A book of record for paid clicks",
  description: "Trakivo keeps the click, the redirect, the postback, and the payout on one line. Invite-only measurement for performance teams.",
};
export const dynamic = "force-dynamic";

const CONTENTS = [
  ["01", "Measure", "What the desk is for, and what it refuses to pretend.", "/measure"],
  ["02", "Record", "What is stored on a click, and how the visitor is sent on.", "/record"],
  ["03", "Match", "How a postback finds its click, and why a repeated transaction is not paid twice.", "/match"],
  ["04", "Books", "How reports group the same rows, and how a total opens down to one click.", "/books"],
  ["05", "Statements", "How approved conversions become a payout, and how profit is revenue minus payout.", "/statements"],
  ["06", "Quality", "The checks that run before a redirect, and the rows that stay out of the totals.", "/quality"],
  ["07", "Desks", "What the admin, the affiliate, and the advertiser each see.", "/desks"],
];

export default async function Home() {
  const user = await currentUser();
  if (user) redirect(homeFor(user.role));
  return (
    <div className="bg-canvas text-ink">
      <MarketingNav />
      <main>
        <section className="mx-auto grid max-w-[1180px] gap-12 px-5 pb-8 pt-14 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:pt-20">
          <div>
            <p className="font-mono text-[12px] text-faint">trakivo.co · measurement</p>
            <h1 className="mt-4 max-w-xl font-display text-[3.3rem] font-medium leading-[0.98] sm:text-[4.6rem]">
              A book of record for every paid click.
            </h1>
            <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-muted">
              Trakivo stores the click, sends the visitor on with a direct redirect, matches the advertiser’s postback to that same click, and posts only the approved conversion to a statement.
            </p>
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
              <Link href="/login" className="bg-brand px-4 py-2.5 text-[14px] font-medium text-white hover:bg-brand-hover">Open the desk</Link>
              <Link href="/record" className="text-[14px] underline decoration-border-strong underline-offset-4">Read how a click is recorded</Link>
            </div>
          </div>
          <aside className="border border-border bg-surface">
            <div className="flex items-baseline justify-between border-b border-border px-4 py-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">Illustrative folio</p>
              <p className="text-[11px] text-faint">Not live traffic</p>
            </div>
            <dl>
              {[
                ["Click", "k7f2q9xd"],
                ["When", "14:02:11 IST"],
                ["Offer", "Example CPA"],
                ["Affiliate", "Publisher 104"],
                ["Redirect", "HTTP 302"],
                ["Landing", "advertiser.example/lp"],
                ["Postback", "txid ORD-104"],
                ["Status", "Approved"],
                ["Revenue", "Entered"],
                ["Payout", "On the statement"],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7.5rem_1fr] border-b border-border px-4 py-2 last:border-b-0">
                  <dt className="text-[12px] text-faint">{k}</dt>
                  <dd className="font-mono text-[12.5px]">{v}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </section>

        <section className="mx-auto max-w-[1180px] px-5 py-12 sm:px-8">
          <div className="flex items-end justify-between gap-4 border-b border-ink pb-3">
            <h2 className="font-display text-[2rem] font-medium">Contents</h2>
            <p className="hidden text-[13px] text-muted sm:block">Seven chapters. Each one is a page.</p>
          </div>
          <ol>
            {CONTENTS.map(([n, title, body, href]) => (
              <li key={n} className="border-b border-border">
                <Link href={href} className="grid gap-1 py-4 sm:grid-cols-[3rem_11rem_1fr] sm:items-baseline sm:gap-6 sm:py-5">
                  <span className="font-mono text-[12px] text-faint">{n}</span>
                  <span className="font-display text-[1.7rem] leading-none">{title}</span>
                  <span className="text-[15px] text-muted">{body}</span>
                </Link>
              </li>
            ))}
          </ol>
        </section>

        <section className="border-y border-border bg-surface">
          <div className="mx-auto max-w-[1180px] px-5 py-14 sm:px-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">One click, followed through · illustrative</p>
            <h2 className="mt-3 max-w-2xl font-display text-[2.3rem] font-medium">The same id is on the click, the conversion, and the statement.</h2>
            <div className="mt-8 overflow-x-auto border border-border">
              <table className="w-full min-w-[760px] text-left text-[13px]">
                <thead className="bg-canvas text-[11px] uppercase tracking-[0.12em] text-faint">
                  <tr>
                    {["Click", "Redirect", "Postback", "Match", "Status", "Statement"].map((h) => (
                      <th key={h} className="px-3 py-2 font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-border">
                    <td className="px-3 py-3 font-mono text-[12px]">k7f2q9xd</td>
                    <td className="px-3 py-3">302 to the offer URL</td>
                    <td className="px-3 py-3 font-mono text-[12px]">ORD-104</td>
                    <td className="px-3 py-3">Click found</td>
                    <td className="px-3 py-3">Approved</td>
                    <td className="px-3 py-3">Payout posted</td>
                  </tr>
                  <tr className="border-t border-border text-muted">
                    <td className="px-3 py-3 font-mono text-[12px]">k7f2q9xd</td>
                    <td className="px-3 py-3">Already sent</td>
                    <td className="px-3 py-3 font-mono text-[12px]">ORD-104</td>
                    <td className="px-3 py-3">Same txid</td>
                    <td className="px-3 py-3">Not counted</td>
                    <td className="px-3 py-3">No second payout</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-[13px] text-muted">These two rows are an example of the rule. Live rows appear only after a real click and a real postback.</p>
          </div>
        </section>

        <section className="mx-auto grid max-w-[1180px] gap-10 px-5 py-14 sm:px-8 lg:grid-cols-2">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">Google Ads</p>
            <h2 className="mt-3 font-display text-[2.3rem] font-medium">The landing address in the ad is the address the visitor receives.</h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-muted">
              When the tracking link includes <span className="font-mono text-[13px] text-ink">force_transparent=true</span> before <span className="font-mono text-[13px] text-ink">redirection_url</span>, Trakivo does not use the saved offer URL. The HTTP 302 Location is that landing address, plus only <span className="font-mono text-[13px] text-ink">click_id</span> and <span className="font-mono text-[13px] text-ink">campaign_id</span>. There is no page in between, no script redirect, and no cookie. The response sends <span className="font-mono text-[13px] text-ink">Cache-Control: no-store</span>. Invalid targets, private addresses, and uncertified nested trackers are refused with HTTP 400. The same rule applies to <span className="font-mono text-[13px] text-ink">/t/</span> and <span className="font-mono text-[13px] text-ink">/s/</span>.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">Trakivo is not a certified tracker until Google says so. The specification is public.</p>
            <p className="mt-4"><Link href="/click-tracker" className="text-[14px] underline decoration-border-strong underline-offset-4">Redirect specification</Link></p>
          </div>
          <pre className="overflow-x-auto border border-border bg-night p-5 font-mono text-[12px] leading-relaxed text-night-text">{`GET /t/CODE
  ?force_transparent=true
  &redirection_url={lpurl}

HTTP/1.1 302
Cache-Control: no-store
Location: {lpurl}
  &click_id=…
  &campaign_id=…`}</pre>
        </section>

        <section className="border-t border-border">
          <div className="mx-auto grid max-w-[1180px] gap-px bg-border px-5 py-14 sm:px-8 lg:grid-cols-3">
            {[
              ["The desk", "Admins create offers, advertisers, and affiliates, approve access, set fraud rules, and build statements from approved conversions."],
              ["The publisher", "Affiliates see the offers opened to them, their clicks and conversions, flagged traffic, and their own postback URL."],
              ["The advertiser", "Advertisers see their offers, pending conversions, flagged traffic on those offers, and the private postback URL."],
            ].map(([title, body]) => (
              <div key={title} className="bg-canvas p-6">
                <h2 className="font-display text-[1.7rem] font-medium">{title}</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{body}</p>
              </div>
            ))}
          </div>
          <div className="mx-auto max-w-[1180px] px-5 pb-4 sm:px-8">
            <Link href="/desks" className="text-[14px] underline decoration-border-strong underline-offset-4">How the three desks differ</Link>
          </div>
        </section>

        <section className="border-t border-border">
          <div className="mx-auto flex max-w-[1180px] flex-wrap items-end justify-between gap-6 px-5 py-16 sm:px-8">
            <div>
              <h2 className="font-display text-[2.5rem] font-medium">Ask for a desk.</h2>
              <p className="mt-2 max-w-md text-[15px] text-muted">There is no public registration. Write to marketing@trakivo.co. The legal entity name for trakivo.co is not confirmed yet.</p>
            </div>
            <Link href="/login" className="bg-brand px-4 py-2.5 text-[14px] font-medium text-white hover:bg-brand-hover">Sign in</Link>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </div>
  );
}
