import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-start justify-center gap-6 px-4 py-16 sm:px-6">
        <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          Run your team&apos;s workflows in one place
        </h1>
        <p className="max-w-xl text-lg text-muted-foreground">
          WorkBot is an enterprise workflow platform. It is being built to take
          on the routine work that moves between people and systems, so your
          team can spend its time on the decisions that need them.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/settings">Open settings</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="/api/health">Health check</a>
          </Button>
        </div>
      </main>
    </>
  );
}
