"use client";

import { useRef, useState } from "react";

const CALENDLY_URL = "https://calendly.com/danhoeller/new-meeting";
const CONTACT_EMAIL = "letstalk@kineticbrandpartners.com";

// Corporate networks and privacy extensions frequently block assets.calendly.com.
// If the widget can't load we fall back to email rather than failing silently.
const SCRIPT_TIMEOUT_MS = 6000;

interface CalendlyButtonProps {
  className?: string;
  children: React.ReactNode;
}

function loadCalendly(): Promise<void> {
  return new Promise((resolve, reject) => {
    if ((window as unknown as { Calendly?: unknown }).Calendly) {
      resolve();
      return;
    }

    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://assets.calendly.com/assets/external/widget.css";
    document.head.appendChild(link);

    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";

    const timer = window.setTimeout(() => {
      script.remove();
      reject(new Error("Calendly script timed out"));
    }, SCRIPT_TIMEOUT_MS);

    script.onload = () => {
      window.clearTimeout(timer);
      resolve();
    };
    script.onerror = () => {
      window.clearTimeout(timer);
      script.remove();
      reject(new Error("Calendly script failed to load"));
    };

    document.head.appendChild(script);
  });
}

export default function CalendlyButton({
  className,
  children,
}: CalendlyButtonProps) {
  const loaded = useRef(false);
  const [state, setState] = useState<"idle" | "loading" | "failed">("idle");

  const openCalendly = async () => {
    if (state === "loading") return;

    if (!loaded.current) {
      setState("loading");
      try {
        await loadCalendly();
        loaded.current = true;
      } catch {
        // Surface the email path instead of leaving a dead button.
        setState("failed");
        return;
      }
    }

    setState("idle");
    (
      window as unknown as {
        Calendly?: { initPopupWidget: (o: { url: string }) => void };
      }
    ).Calendly?.initPopupWidget({ url: CALENDLY_URL });
  };

  // Once loading has failed, the control becomes a mailto link so the
  // visitor still has a way to reach out.
  if (state === "failed") {
    return (
      <a className={className} href={`mailto:${CONTACT_EMAIL}`}>
        Email instead <span aria-hidden>&rarr;</span>
      </a>
    );
  }

  return (
    <button
      onClick={openCalendly}
      className={className}
      aria-busy={state === "loading"}
      disabled={state === "loading"}
    >
      {state === "loading" ? "Opening…" : children}
    </button>
  );
}
