import type { Metadata } from "next";
import { Suspense } from "react";
import { UnsubscribeClient } from "./unsubscribe-client";

export const metadata: Metadata = {
  title: "Unsubscribe — Daylo",
  robots: { index: false },
};

function Body({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  // read lazily inside the render so the shell can prerender
  return <Suspense fallback={null}><Inner searchParams={searchParams} /></Suspense>;
}

async function Inner({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token } = await searchParams;

  return (
    <>
      {token ? (
        <UnsubscribeClient token={token} />
      ) : (
        <p className="text-[15px] leading-relaxed text-subtle">
          This page needs the link from one of our emails. If you lost it,
          reply to any email we sent you and we&apos;ll remove you.
        </p>
      )}
    </>
  );
}

export default function UnsubscribePage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  return (
    <main id="main" className="mx-auto w-full max-w-[560px] flex-1 px-5 py-24">
      <h1 className="font-heading text-3xl font-extrabold tracking-tight">Unsubscribe</h1>
      <div className="mt-6">
        <Body searchParams={searchParams} />
      </div>
    </main>
  );
}