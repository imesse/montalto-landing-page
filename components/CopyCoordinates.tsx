"use client";

import { useState } from "react";
import styles from "./Campo.module.css";

export function CopyCoordinates({ value }: { value: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    setTimeout(() => setStatus("idle"), 2500);
  }

  return (
    <button type="button" className={styles.copyButton} onClick={copy}>
      <span aria-live="polite">
        {status === "copied"
          ? "Copiate"
          : status === "failed"
            ? "Copia non riuscita"
            : "Copia coordinate"}
      </span>
    </button>
  );
}
