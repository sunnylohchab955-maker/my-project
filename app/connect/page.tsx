"use client";

import { signIn } from "next-auth/react";

export default function ConnectPage() {
  return (
    <div
      style={{
        display: "grid",
        placeItems: "center",
        minHeight: "100vh",
      }}
    >
      <button
        onClick={() =>
          signIn("google", {
            callbackUrl: "/dashboard",
          })
        }
        style={{
          padding: "18px 40px",
          fontSize: 20,
          cursor: "pointer",
        }}
      >
        Connect My Google Calendar
      </button>
    </div>
  );
}