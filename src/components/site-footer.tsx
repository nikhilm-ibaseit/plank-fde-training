import Link from "next/link";
import { config } from "@/lib/config";

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4 text-sm text-muted-foreground sm:px-6">
        <Link href="/" className="hover:text-foreground">
          WorkBot
        </Link>
        <span>
          Version <span className="font-mono">{config.commit}</span>
        </span>
      </div>
    </footer>
  );
}
