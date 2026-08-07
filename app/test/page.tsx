"use client";

import { useSession } from "next-auth/react";

export default function TestPage() {
  const { data: session } = useSession();

  return (
    <div
      style={{
        padding: 40,
        color: "#000",
        fontFamily: "sans-serif",
      }}
    >
      <h1>OAuth Test</h1>

      <pre>
        {JSON.stringify(session, null, 2)}
      </pre>
    </div>
  );
}