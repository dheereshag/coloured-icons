"use client";

import { useEffect, useRef } from "react";
import { Cancel01Icon, Search01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Kbd } from "@/components/ui/kbd";
import useSearchShortcuts from "@/hooks/useSearchShortcuts";
import { consumeSearchFocusRequest, focusSearch, SEARCH_INPUT_ID } from "@/lib/focus-search";

interface SearchBoxProps {
  value: string;
  onValueChange: (value: string) => void;
}

export function SearchBox({ value, onValueChange }: SearchBoxProps) {
  const ref = useRef<HTMLInputElement>(null);
  useSearchShortcuts(ref);

  useEffect(() => {
    if (consumeSearchFocusRequest()) focusSearch();
  }, []);

  const handleClear = () => {
    onValueChange("");
    ref.current?.focus();
  };

  return (
    <InputGroup className="h-10">
      <InputGroupInput
        ref={ref}
        id={SEARCH_INPUT_ID}
        type="search"
        placeholder="Search icons…"
        aria-label="Search icons"
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        className="[&::-webkit-search-cancel-button]:appearance-none"
      />
      <InputGroupAddon>
        <HugeiconsIcon icon={Search01Icon} strokeWidth={2} />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">
        {value ? (
          <InputGroupButton size="icon-xs" aria-label="Clear search" onClick={handleClear}>
            <HugeiconsIcon icon={Cancel01Icon} strokeWidth={2} />
          </InputGroupButton>
        ) : (
          <Kbd className="hidden sm:inline-flex">⌘K</Kbd>
        )}
      </InputGroupAddon>
    </InputGroup>
  );
}
