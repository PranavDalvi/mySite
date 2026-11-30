import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Copies an email address to the clipboard and manages temporary "copied" feedback state.
 */
export function useCopyEmail(email: string, resetMs = 2000) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const copyEmail = useCallback(async () => {
    if (typeof navigator === "undefined" || !navigator.clipboard?.writeText) {
      return false;
    }

    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
        timerRef.current = null;
      }, resetMs);
      return true;
    } catch {
      setCopied(false);
      return false;
    }
  }, [email, resetMs]);

  return { copied, copyEmail } as const;
}
