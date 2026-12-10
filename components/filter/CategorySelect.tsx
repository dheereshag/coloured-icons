import { HugeiconsIcon } from "@hugeicons/react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Category } from "@/interfaces";

interface CategorySelectProps {
  categories: Category[];
  value: string;
  onValueChange: (category: string) => void;
}

export function CategorySelect({ categories, value, onValueChange }: CategorySelectProps) {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger aria-label="Icon category" className="w-full sm:hidden">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {categories.map((category) => (
            <SelectItem key={category.name} value={category.name}>
              <HugeiconsIcon icon={category.icon} strokeWidth={2} />
              {category.name}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
