export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4 py-16">
      <main className="w-full max-w-4xl space-y-12">
        <div className="text-center">
          <h1 className="text-5xl font-bold tracking-tight text-gray-900">
            WorkBot
          </h1>
          <p className="mt-4 text-xl text-gray-600">
            Streamline your workflow requests with an enterprise-grade request
            management platform.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          <div className="rounded-lg border border-gray-200 p-6">
            <h3 className="mb-2 text-lg font-semibold">Submit Requests</h3>
            <p className="text-gray-600">
              Create and track requests across teams with priority levels and
              status tracking.
            </p>
          </div>

          <div className="rounded-lg border border-gray-200 p-6">
            <h3 className="mb-2 text-lg font-semibold">Filter & Search</h3>
            <p className="text-gray-600">
              Find what you need with powerful filters by team, status, and
              priority.
            </p>
          </div>

          <div className="rounded-lg border border-gray-200 p-6">
            <h3 className="mb-2 text-lg font-semibold">Policy Management</h3>
            <p className="text-gray-600">
              Access company policies and guidelines in one centralized
              location.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
