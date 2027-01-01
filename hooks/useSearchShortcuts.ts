import { useEffect } from "react";

/** Focus the given input on Cmd/Ctrl+K. */
export default function useSearchShortcuts(ref: React.RefObject<HTMLInputElement | null>) {
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        ref.current?.focus();
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [ref]);
}
