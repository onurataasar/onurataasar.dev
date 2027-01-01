"use client";

import { useEffect } from "react";
import { ErrorMessage } from "@/components/ErrorMessage";

export default function MediumError({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error("Medium post error:", error);
  }, [error]);

  return (
    <ErrorMessage
      message="Yazı Medium'dan alınamadı. Birkaç dakika sonra tekrar deneyebilirsin."
      reset={reset}
    />
  );
}
