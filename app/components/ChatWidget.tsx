"use client";

import { useState, useEffect } from "react";
import styles from "./chat.module.css";

type Message = {
  text: string;
  bot: boolean;
};

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [step, setStep] = useState(0);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  /* =========================
     HELPERS
  ========================= */

  const delay = (ms: number) =>
    new Promise((res) => setTimeout(res, ms));

  const addMessage = (text: string, bot = false) => {
    setMessages((prev) => [...prev, { text, bot }]);
  };

  const sendBot = async (text: string) => {
    setTyping(true);
    await delay(800 + Math.random() * 600); // dynamic typing
    setTyping(false);
    addMessage(text, true);
  };

  /* =========================
     VALIDATIONS
  ========================= */

  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const formatIndianPhone = (value: string) => {
    const cleaned = value.replace(/\D/g, "").slice(-10);
    return cleaned;
  };

  const isValidPhone = (value: string) => {
    return /^[6-9]\d{9}$/.test(value); // Indian numbers
  };

  /* =========================
     START FLOW
  ========================= */

  useEffect(() => {
    if (open && messages.length === 0) {
      startConversation();
    }
  }, [open]);

  const startConversation = async () => {
    await sendBot("Hello! 👋 Welcome to Levion Studio.");
    await sendBot("How are you doing today?");
    await sendBot("What’s your name?");
    setStep(1);
  };

  /* =========================
     SEND HANDLER
  ========================= */

  const handleSend = async () => {
    if (!input.trim()) return;

    const userText = input.trim();
    addMessage(userText, false);
    setInput("");

    /* ===== NAME ===== */
    if (step === 1) {
      setName(userText);

      await sendBot(`Nice to meet you, ${userText}! ✨`);
      await sendBot("Please share your email address.");

      setStep(2);
    }

    /* ===== EMAIL ===== */
    else if (step === 2) {
      if (!isValidEmail(userText)) {
        await sendBot("That doesn’t look like a valid email. Try again 😊");
        return;
      }

      setEmail(userText);

      await sendBot("Got it! Now your phone number?");
      await sendBot("You can enter 10-digit number (India 🇮🇳)");

      setStep(3);
    }

    /* ===== PHONE ===== */
    else if (step === 3) {
      const cleaned = formatIndianPhone(userText);

      if (!isValidPhone(cleaned)) {
        await sendBot("Please enter a valid 10-digit Indian number 📱");
        return;
      }

      const formatted = `+91 ${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
      setPhone(formatted);

      await sendBot("Perfect 👌");

      await sendBot("Which service are you interested in?");

      await delay(500);

      addMessage(
        "Development → Website Design | Custom Software | App Development",
        true
      );
      addMessage(
        "Marketing → SEO | Google Ads | Meta Ads",
        true
      );
      addMessage(
        "Creative → Product Shoot",
        true
      );

      setStep(4);
    }

    /* ===== SERVICE ===== */
    else if (step === 4) {
      await sendBot(`Thanks ${name} 🥂`);

      await sendBot(
        "Our expert will review your requirements and contact you shortly."
      );

      await sendBot("Have a fantastic day 🚀");

      console.log({
        name,
        email,
        phone,
        service: userText,
      });

      setStep(5);
    }
  };

  /* =========================
     UI
  ========================= */

  return (
    <>
      <button
        className={styles.fab}
        onClick={() => setOpen(!open)}
      >
        💬
      </button>

      {open && (
        <div className={styles.popup}>
          <div className={styles.header}>
            <span>Levion Support</span>
            <button onClick={() => setOpen(false)}>✕</button>
          </div>

          <div className={styles.body}>
            {messages.map((m, i) => (
              <div
                key={i}
                className={m.bot ? styles.bot : styles.user}
              >
                {m.text}
              </div>
            ))}

            {typing && (
              <div className={styles.typing}>
                typing...
              </div>
            )}
          </div>

          <div className={styles.inputBox}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSend();
              }}
            />

            <button onClick={handleSend}>➤</button>
          </div>
        </div>
      )}
    </>
  );
}