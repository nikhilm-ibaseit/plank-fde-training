import { cookies } from "next/headers";
import { after } from "next/server";

const POSTHOG_HOST = "https://us.i.posthog.com";

export async function track(
  event: string,
  properties: Record<string, unknown> = {},
) {
  const key = process.env.POSTHOG_KEY;
  if (!key) return;

  const cookieStore = await cookies();
  const visitorId = cookieStore.get("visitor")?.value;
  if (!visitorId) return;

  after(async () => {
    try {
      await fetch(`${POSTHOG_HOST}/i/v0/e/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          api_key: key,
          event,
          distinct_id: visitorId,
          properties,
        }),
      });
    } catch {
      // Analytics failures are non-critical
    }
  });
}
