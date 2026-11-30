import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/logo";
import { Icon } from "@/components/icons";

const NAV = [
  { href: "/measure", label: "Measure" },
  { href: "/record", label: "Record" },
  { href: "/match", label: "Match" },
  { href: "/books", label: "Books" },
  { href: "/statements", label: "Statements" },
  { href: "/quality", label: "Quality" },
  { href: "/desks", label: "Desks" },
];

export function MarketingNav({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const dark = tone === "dark";
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-canvas/95 text-ink backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1180px] items-end gap-6 px-5 pb-3 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Trakivo home">
          <Logo size={22} />
          <span className="font-display text-[26px] leading-none tracking-tight">Trakivo</span>
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-4 lg:flex">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="py-2 text-[12.5px] text-muted transition hover:text-ink">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto hidden items-center gap-2 lg:flex">
          <Link href="/login" className="border-b border-ink pb-0.5 text-[13px] font-medium text-ink">Open the desk</Link>
        </div>
        <details className="relative ml-auto lg:hidden">
          <summary className={`grid size-9 list-none place-items-center rounded-sm border [&::-webkit-details-marker]:hidden ${dark ? "border-night-border" : "border-border"}`} aria-label="Menu">
            <Icon name="menu" size={18} />
          </summary>
          <div className="absolute right-0 top-full mt-2 w-60 rounded-md border border-border bg-surface p-2 text-ink shadow-pop">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} className="block rounded-sm px-3 py-2 text-[14px] hover:bg-surface-2">{item.label}</Link>
            ))}
            <div className="my-2 h-px bg-border" />
            <Link href="/login" className="block rounded-sm bg-brand px-3 py-2 text-center text-[14px] font-medium text-white">Sign in</Link>
          </div>
        </details>
      </div>
    </header>
  );
}

export function MarketingFooter() {
  return (
    <footer className="border-t border-border bg-canvas text-muted">
      <div className="mx-auto grid max-w-[1180px] gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="font-display text-[28px] leading-none text-ink">Trakivo</p>
          <p className="mt-3 max-w-xs text-[14px] leading-relaxed">A measurement desk for clicks, postbacks, and the payout that follows.</p>
        </div>
        <FooterColumn title="The book" links={[["Measure", "/measure"], ["Record", "/record"], ["Match", "/match"], ["Books", "/books"], ["Statements", "/statements"], ["Quality", "/quality"], ["Desks", "/desks"]]} />
        <FooterColumn title="The desk" links={[["Sign in", "/login"], ["Documentation", "/docs"], ["Redirect specification", "/click-tracker"], ["Terms of Service", "/terms"], ["Privacy policy", "/privacy"], ["marketing@trakivo.co", "mailto:marketing@trakivo.co"]]} />
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-3 px-5 py-5 text-[12.5px] sm:px-8">
          <span>© {new Date().getFullYear()} Trakivo. trakivo.co</span>
          <span>Redirects are HTTPS 302, not cached, and set no cookie.</span>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-[0.16em] text-ink">{title}</p>
      <ul className="mt-3 space-y-2 text-[13.5px]">
        {links.map(([label, href]) => (
          <li key={href}><Link href={href} className="transition hover:text-ink">{label}</Link></li>
        ))}
      </ul>
    </div>
  );
}

export function PublicPage({ title, eyebrow, intro, children }: { title: string; eyebrow?: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-surface">
      <MarketingNav tone="light" />
      <div className="border-b border-border bg-canvas">
        <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
          {eyebrow ? <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-brand">{eyebrow}</p> : null}
          <h1 className="mt-2 max-w-3xl font-display text-[2.6rem] font-medium leading-[1.05] text-ink sm:text-[3.4rem]">{title}</h1>
          {intro ? <div className="mt-3 text-[15px] leading-relaxed text-muted">{intro}</div> : null}
        </div>
      </div>
      <main className="mx-auto max-w-3xl px-5 py-12 text-[15px] leading-relaxed text-ink sm:px-8 [&_a]:font-medium [&_a]:text-brand [&_code]:rounded-[5px] [&_code]:bg-surface-2 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[13px] [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-[1.7rem] [&_h2]:font-medium [&_h2]:leading-tight [&_li]:mt-1.5 [&_p]:mt-3 [&_pre]:mt-3 [&_pre]:overflow-x-auto [&_pre]:rounded-md [&_pre]:bg-night [&_pre]:p-4 [&_pre]:font-mono [&_pre]:text-[12.5px] [&_pre]:text-night-text [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </main>
      <MarketingFooter />
    </div>
  );
}
