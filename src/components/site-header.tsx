import Link from "next/link";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="border-b">
      <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="font-semibold tracking-tight">
          WorkBot
        </Link>
        <nav className="flex items-center gap-2">
          <Button asChild variant="ghost">
            <Link href="/requests">Requests</Link>
          </Button>
          <Button asChild variant="ghost">
            <Link href="/settings">Settings</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
