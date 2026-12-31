import type { Metadata } from "next";
import { RequestForm } from "./request-form";
import { Track } from "@/components/Track";

export const metadata: Metadata = { title: "New Request" };

export default function NewRequestPage() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-10 sm:px-6">
      <Track />
      <h1 className="mb-6 text-2xl font-semibold tracking-tight">
        Submit a request
      </h1>
      <RequestForm />
    </main>
  );
}
