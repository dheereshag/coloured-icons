import { useLayoutEffect, useRef, useState } from "react";

const useCopy = () => {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timeoutRef = useRef<number | null>(null);

  // Also runs when the route is hidden (cacheComponents keeps it mounted), so reset the status too.
  useLayoutEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
      setStatus("idle");
    };
  }, []);

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch (err) {
      console.error("Failed to copy to clipboard:", err);
      setStatus("failed");
    }
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => setStatus("idle"), 2000);
  };

  return { status, handleCopy };
};

export default useCopy;
