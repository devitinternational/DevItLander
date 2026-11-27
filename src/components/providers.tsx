"use client";

/**
 * App-wide providers. react-query, the tooltip provider and the toast host
 * were removed in the 2026-11 revamp: nothing on the site used them, and they
 * cost hydration time on every route.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
