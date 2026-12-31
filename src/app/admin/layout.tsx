import Link from "next/link";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 border-r bg-muted/50">
        <div className="p-6">
          <Link href="/" className="font-semibold tracking-tight">
            WorkBot Admin
          </Link>
          <nav className="mt-6 space-y-1">
            <Link
              href="/admin"
              className="block rounded-md px-3 py-2 text-sm hover:bg-accent"
            >
              Overview
            </Link>
            <Link
              href="/admin/settings"
              className="block rounded-md px-3 py-2 text-sm hover:bg-accent"
            >
              Settings
            </Link>
          </nav>
        </div>
      </aside>
      <main className="flex-1">{children}</main>
    </div>
  );
}
