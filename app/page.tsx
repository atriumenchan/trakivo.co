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
  ["01", "Record", "record"],
  ["02", "Match", "match"],
  ["03", "Books", "books"],
  ["04", "Statements", "statements"],
  ["05", "Quality", "quality"],
  ["06", "Desks", "desks"],
  ["07", "Redirect", "redirect"],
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
            <h1 className="mt-4 max-w-xl font-display text-[3.3rem] font-medium leading-[0.98] sm:text-[4.6rem]">A book of record for every paid click.</h1>
            <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-muted">Trakivo stores the click, sends the visitor on with a direct redirect, matches the advertiser’s postback to that same click, and posts only the approved conversion to a statement.</p>
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
              <Link href="/login" className="bg-brand px-4 py-2.5 text-[14px] font-medium text-white hover:bg-brand-hover">Open the desk</Link>
              <a href="#record" className="text-[14px] underline decoration-border-strong underline-offset-4">Start at the record</a>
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

        <nav aria-label="Contents" className="border-y border-ink">
          <ol className="mx-auto flex max-w-[1180px] gap-6 overflow-x-auto px-5 py-4 sm:px-8">
            {CONTENTS.map(([n, title, href]) => (
              <li key={n}>
                <a href={`#${href}`} className="whitespace-nowrap font-mono text-[12px] text-muted hover:text-ink"><span className="text-faint">{n}</span> {title}</a>
              </li>
            ))}
          </ol>
        </nav>

        <section id="record" className="mx-auto grid max-w-[1180px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">01 · Record</p>
            <h2 className="mt-3 font-display text-[2.4rem] font-medium leading-tight">The click is written down before the visitor is sent on.</h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-muted">A tracking link is trakivo.co/t/CODE. A smart link is /s/CODE and chooses among offers by weight. Trakivo checks status, cap, country, device, and schedule, stores the click, then answers with HTTPS and HTTP 302. There is no page in between and no redirect cookie. The response is not cached, and it sends HSTS.</p>
            <p className="mt-4 text-[15.5px] leading-relaxed text-muted">sub1 through sub10, source, and the parameters the ad network put on the link are kept with the click. A link without Google’s parameters still goes to the landing URL saved on the offer.</p>
            <p className="mt-4"><Link href="/record" className="text-[14px] underline decoration-border-strong underline-offset-4">The full record</Link></p>
          </div>
          <div className="border border-border">
            <p className="border-b border-border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-faint">Kept on the click</p>
            <ul className="grid sm:grid-cols-2">
              {["Click id", "Time, IST", "IP address", "User agent", "Device and OS", "Country, city, ISP when the lookup returns them", "Referrer", "Offer and affiliate", "sub1–sub10 and source", "Cap and targeting decision"].map((item) => (
                <li key={item} className="border-b border-border px-4 py-3 text-[14px] last:border-b-0 sm:[&:nth-last-child(2)]:border-b-0">{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="match" className="border-y border-border bg-surface">
          <div className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">02 · Match · illustrative</p>
            <h2 className="mt-3 max-w-2xl font-display text-[2.4rem] font-medium">The postback has to name the click that already happened.</h2>
            <p className="mt-4 max-w-3xl text-[15.5px] leading-relaxed text-muted">Each advertiser has a private postback. GET or POST. Trakivo looks up click_id, attaches the conversion to that offer and affiliate, and applies the goal’s payout and revenue. The call is logged. If the affiliate set a postback, it fires after a counted conversion. An unknown click id is not paid. A postback outside the click’s attribution window does not match.</p>
            <div className="mt-8 overflow-x-auto border border-border bg-canvas">
              <table className="w-full min-w-[760px] text-left text-[13px]">
                <thead className="text-[11px] uppercase tracking-[0.12em] text-faint">
                  <tr>{["Click", "Redirect", "Postback", "Match", "Status", "Statement"].map((h) => <th key={h} className="px-3 py-2 font-medium">{h}</th>)}</tr>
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
            <p className="mt-3 text-[13px] text-muted">A transaction id is stored once per offer. The second call is logged and answered, and it does not create a second conversion. These two rows are the rule, not live traffic.</p>
          </div>
        </section>

        <section id="books" className="mx-auto grid max-w-[1180px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">03 · Books</p>
            <h2 className="mt-3 font-display text-[2.4rem] font-medium leading-tight">A total is a group of rows. Any row opens back to one click.</h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-muted">Reports are in IST. Group by hour, day, month, offer, affiliate, advertiser, goal, country, device, operating system, or source. A row opens to the clicks and conversions behind it, and a click opens to everything stored on it. Totals show clicks, conversions, conversion rate, and earnings per click. CSV follows the filters on the screen. Flagged and blocked clicks stay out of the totals. Only approved conversions enter revenue, payout, and profit.</p>
            <p className="mt-4"><Link href="/books" className="text-[14px] underline decoration-border-strong underline-offset-4">How the books are grouped</Link></p>
          </div>
          <ol className="border-t border-ink">
            {["Hour, day, or month", "Offer, affiliate, or advertiser", "Goal", "Country", "Device or operating system", "Source", "Then the click itself"].map((item, index) => (
              <li key={item} className="flex gap-4 border-b border-border py-3">
                <span className="font-mono text-[12px] text-faint">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-[15px]">{item}</span>
              </li>
            ))}
          </ol>
        </section>

        <section id="statements" className="border-y border-border bg-surface">
          <div className="mx-auto grid max-w-[1180px] gap-8 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_1fr]">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">04 · Statements</p>
              <h2 className="mt-3 font-display text-[2.4rem] font-medium leading-tight">A statement takes approved conversions that are not already paid.</h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-muted">Profit on a row is revenue minus payout. Rejected and reversed conversions do not enter a statement. Once a statement is paid, a reversal of a conversion on it is refused. Affiliates see their own conversions. Advertisers see pending conversions on their offers. The public site does not publish a revenue total.</p>
            </div>
            <div className="border border-border bg-canvas p-6">
              <p className="font-mono text-[12px] text-faint">The line</p>
              <p className="mt-4 font-display text-[2rem] leading-tight">approved revenue − approved payout = profit</p>
              <p className="mt-4 text-[14px] leading-relaxed text-muted">Custom payouts can be set per affiliate on an offer. If none is set, the offer’s payout is used. Goal-level payout and revenue override the offer when the postback names a goal.</p>
            </div>
          </div>
        </section>

        <section id="quality" className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">05 · Quality</p>
          <h2 className="mt-3 max-w-2xl font-display text-[2.4rem] font-medium">A bad click is flagged or refused before it becomes a payout.</h2>
          <p className="mt-4 max-w-3xl text-[15.5px] leading-relaxed text-muted">Rules run on the click and on the conversion. A rule can flag, reject, or pause. Flagged rows stay visible so the advertiser and the publisher can see them, and they stay out of report totals. Google’s own ad checkers are flagged, not rejected, so a review takes the same hop as a visitor.</p>
          <div className="mt-8 grid border-t border-ink sm:grid-cols-2">
            {[
              ["Bot and headless agents", "Known bot, spider, crawler, and headless user agents are caught on the click."],
              ["Bursts from one IP", "Too many clicks from one IP on one offer inside the window can be flagged or blocked."],
              ["Blocked addresses", "An IP on the block list does not reach the advertiser."],
              ["Datacenter addresses", "Addresses in the datacenter list can be flagged as bad traffic and kept out of the totals."],
              ["Repeated orders", "The same transaction id on the same offer does not pay twice."],
              ["Private and nested targets", "A private landing address or an uncertified nested tracker returns HTTP 400 and does not redirect."],
            ].map(([title, body]) => (
              <div key={title} className="border-b border-border py-5 sm:odd:pr-8 sm:even:pl-8">
                <h3 className="font-display text-[1.4rem]">{title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="desks" className="border-t border-border bg-surface">
          <div className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">06 · Desks</p>
            <h2 className="mt-3 font-display text-[2.4rem] font-medium">Three desks. The same click.</h2>
            <div className="mt-8 overflow-x-auto border border-border bg-canvas">
              <table className="w-full min-w-[680px] text-left text-[14px]">
                <thead className="text-[11px] uppercase tracking-[0.12em] text-faint">
                  <tr>{["", "The desk", "The publisher", "The advertiser"].map((h) => <th key={h || "cap"} className="px-4 py-3 font-medium">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {[
                    ["Offers and links", "Create and assign", "Only offers opened to them", "Their own offers"],
                    ["Clicks and conversions", "Every row", "Their own", "Their offers"],
                    ["Postbacks", "Both logs", "Their postback URL", "Their private URL"],
                    ["Reports", "All groups and CSV", "Their results", "Their results"],
                    ["Rules and statements", "Full control", "See flagged traffic", "See flagged traffic"],
                  ].map((row) => (
                    <tr key={row[0]} className="border-t border-border">
                      {row.map((cell) => <td key={cell} className="px-4 py-3">{cell}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section id="redirect" className="mx-auto grid max-w-[1180px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">07 · Google Ads</p>
            <h2 className="mt-3 font-display text-[2.4rem] font-medium leading-tight">The landing address in the ad is the address the visitor receives.</h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-muted">When the link includes force_transparent=true before redirection_url, Trakivo does not use the saved offer URL. The HTTP 302 Location is that landing address plus only click_id and campaign_id. No page in between, no script redirect, no cookie. Cache-Control: no-store. The same rule applies to /t/ and /s/. Trakivo is not a certified tracker until Google says so.</p>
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
          <div className="mx-auto grid max-w-[1180px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[0.7fr_1.3fr]">
            <h2 className="font-display text-[2.2rem] font-medium">Questions</h2>
            <div className="divide-y divide-border border-y border-border">
              {[
                ["Who can use Trakivo?", "Nobody registers on the public site. The desk is issued. Affiliates see their offers, conversions, and postback. Advertisers see their offers and their private postback. Write to marketing@trakivo.co."],
                ["Where do the rows live?", "In this product’s own database. Trakivo does not share that database with another tracker. The privacy page lists the fields on a click and a conversion."],
                ["What if the order is sent twice?", "The transaction id is kept once per offer. The repeat is logged and is not paid again."],
                ["Is Trakivo certified for Google Ads?", "No. Certification is Google’s decision. The redirect behavior is published on the specification page. The legal entity name for trakivo.co is not confirmed yet."],
              ].map(([q, a]) => (
                <details key={q} className="group py-4">
                  <summary className="cursor-pointer list-none font-display text-[1.35rem] [&::-webkit-details-marker]:hidden">{q}</summary>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-ink">
          <div className="mx-auto flex max-w-[1180px] flex-wrap items-end justify-between gap-6 px-5 py-16 sm:px-8">
            <div>
              <h2 className="font-display text-[2.6rem] font-medium">Ask for a desk.</h2>
              <p className="mt-2 max-w-md text-[15px] text-muted">marketing@trakivo.co. Sign in if you already have one. Today’s book is the clicks and approved conversions in the range you pick.</p>
            </div>
            <Link href="/login" className="bg-brand px-4 py-2.5 text-[14px] font-medium text-white hover:bg-brand-hover">Sign in</Link>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </div>
  );
}
