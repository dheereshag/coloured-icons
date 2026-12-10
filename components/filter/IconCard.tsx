import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item";
import type { Icon } from "@/interfaces";
import { computeIconSize } from "@/lib/utils";

interface IconCardProps {
  icon: Icon;
  onSelect: (icon: Icon) => void;
}

export function IconCard({ icon, onSelect }: IconCardProps) {
  return (
    <Item
      asChild
      variant="outline"
      className="w-full flex-nowrap text-left transition-[color,background-color,border-color,scale] hover:bg-accent/50 active:scale-[0.98] motion-reduce:active:scale-100"
    >
      <button type="button" onClick={() => onSelect(icon)}>
        <ItemMedia>
          <i className={`ci ci-${icon.classes[0]} ci-${computeIconSize(icon)}x`} aria-hidden />
        </ItemMedia>
        <ItemContent className="min-w-0">
          <ItemTitle className="w-full truncate">{icon.name}</ItemTitle>
          <ItemDescription className="truncate">{icon.url}</ItemDescription>
        </ItemContent>
      </button>
    </Item>
  );
}
