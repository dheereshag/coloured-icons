import { HugeiconsIcon } from "@hugeicons/react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { Category } from "@/interfaces";

interface CategoryListProps {
  categories: Category[];
  value: string;
  onValueChange: (category: string) => void;
}

export function CategoryList({ categories, value, onValueChange }: CategoryListProps) {
  return (
    <ToggleGroup
      type="single"
      spacing={1}
      value={value}
      // Radix emits "" when the active item is clicked again; keep a category selected.
      onValueChange={(next) => next && onValueChange(next)}
      aria-label="Icon category"
      className="hidden w-full shrink-0 overflow-x-auto pb-2 sm:flex lg:w-64 lg:flex-col lg:items-stretch lg:pb-0"
    >
      {categories.map((category) => (
        <ToggleGroupItem
          key={category.name}
          value={category.name}
          className="justify-start transition-[color,background-color,scale] focus-visible:ring-inset active:scale-[0.97] motion-reduce:active:scale-100"
        >
          <HugeiconsIcon icon={category.icon} strokeWidth={2} />
          {category.name}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
