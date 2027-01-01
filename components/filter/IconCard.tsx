import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item";
import type { Icon } from "@/interfaces";
import { computeIconSize } from "@/lib/utils";

interface IconCardProps {
  icon: Icon;
  onSelect: (icon: Icon, card: HTMLButtonElement) => void;
}

export function IconCard({ icon, onSelect }: IconCardProps) {
  return (
    <Item
      asChild
      variant="outline"
      className="w-full flex-nowrap text-left transition-[color,background-color,border-color,scale] hover:bg-accent/50 focus-visible:ring-inset active:scale-[0.98] motion-reduce:active:scale-100"
    >
      <button type="button" onClick={(e) => onSelect(icon, e.currentTarget)}>
        <ItemMedia>
          <i
            className={`ci ci-${icon.classes[0]} ci-${computeIconSize(icon.classes[0], icon.category)}x`}
            aria-hidden
          />
        </ItemMedia>
        <ItemContent className="min-w-0">
          <ItemTitle className="block w-full truncate">{icon.name}</ItemTitle>
          {icon.url ? (
            <ItemDescription className="line-clamp-none truncate text-nowrap">
              {icon.url}
            </ItemDescription>
          ) : null}
        </ItemContent>
      </button>
    </Item>
  );
}
