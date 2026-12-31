import { Suspense } from "react";
import { track } from "@/lib/analytics";

export function Track() {
  return (
    <Suspense fallback={null}>
      <TrackPageView />
    </Suspense>
  );
}

async function TrackPageView() {
  await track("page_view", {});
  return null;
}
