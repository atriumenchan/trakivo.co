import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser, homeFor } from "@/lib/auth";
import { Banner, Field, btn, inputClass } from "@/components/ui";

export const metadata = { title: "Sign in" };
export const dynamic = "force-dynamic";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const user = await currentUser();
  if (user) redirect(homeFor(user.role));
  const { error } = await searchParams;
  return (
    <main className="min-h-screen bg-canvas">
      <div className="mx-auto grid min-h-screen max-w-[1100px] lg:grid-cols-[1fr_26rem]">
        <section className="hidden border-r border-border px-8 py-10 lg:block">
          <Link href="/" className="font-display text-[32px] leading-none">Trakivo</Link>
          <p className="mt-16 max-w-sm font-display text-[2.4rem] font-medium leading-tight">Sign in to the measurement desk.</p>
          <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-muted">Clicks, postbacks, fraud marks, and statements. Affiliates and advertisers see only their own rows.</p>
        </section>
        <section className="flex flex-col px-5 py-8 sm:px-10">
          <Link href="/" className="font-display text-[28px] leading-none lg:hidden">Trakivo</Link>
          <div className="my-auto w-full max-w-sm py-12">
            <h1 className="font-display text-[2rem] font-medium">Sign in</h1>
            <p className="mt-2 text-[14px] text-muted">Invite only. No public registration.</p>
            <form action="/api/login" method="post" className="mt-8 space-y-4">
              <Banner error={error} />
              <Field label="Email">
                <input className={inputClass} name="email" type="email" required autoComplete="username" placeholder="you@company.com" />
              </Field>
              <Field label="Password">
                <input className={inputClass} name="password" type="password" required autoComplete="current-password" />
              </Field>
              <button className={`${btn} w-full py-2.5`}>Sign in</button>
            </form>
            <p className="mt-6 text-[13px] leading-relaxed text-muted">No account? Write to <a className="text-brand underline" href="mailto:marketing@trakivo.co">marketing@trakivo.co</a>.</p>
          </div>
          <p className="flex flex-wrap gap-5 text-[12.5px] text-muted">
            <Link href="/" className="hover:text-ink">Home</Link>
            <Link href="/privacy" className="hover:text-ink">Privacy</Link>
            <Link href="/terms" className="hover:text-ink">Terms</Link>
            <Link href="/click-tracker" className="hover:text-ink">Redirect rules</Link>
          </p>
        </section>
      </div>
    </main>
  );
}
