"use client";

import { useState } from "react";
import { EMAIL } from "@/lib/site";

export function CopyEmail() {
  const [label, setLabel] = useState("Adresi kopyala");

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setLabel("Kopyalandı");
    } catch {
      setLabel("Kopyalanamadı");
    }
    setTimeout(() => setLabel("Adresi kopyala"), 2000);
  }

  return (
    <button type="button" onClick={copy} className="button button-outline" aria-live="polite">
      {label}
    </button>
  );
}
