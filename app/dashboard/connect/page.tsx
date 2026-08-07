"use client";

import { signIn } from "next-auth/react";

export default function ConnectGoogle() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
      }}
    >
      <button
        onClick={() => signIn("google")}
        style={{
          padding: "18px 30px",
          borderRadius: "12px",
          border: "none",
          background: "#111",
          color: "#fff",
          cursor: "pointer",
          fontSize: "18px",
        }}
      >
        Connect Google Calendar
      </button>
    </main>
  );
}