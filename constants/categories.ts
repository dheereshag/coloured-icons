import {
  Airplane01Icon,
  Car01Icon,
  CpuIcon,
  Dollar01Icon,
  GameController01Icon,
  GridViewIcon,
  HashtagIcon,
  Medicine02Icon,
  Mortarboard01Icon,
  MusicNote01Icon,
  PaintBoardIcon,
  RabbitIcon,
  Restaurant01Icon,
  School01Icon,
  TShirtIcon,
} from "@hugeicons/core-free-icons";
import type { Category } from "@/interfaces";
import { ALL_CATEGORY } from "@/lib/filter-icons";

const categories: Category[] = [
  { name: ALL_CATEGORY, icon: GridViewIcon },
  { name: "Art and Music", icon: PaintBoardIcon },
  { name: "Automobile", icon: Car01Icon },
  { name: "Clothing and Apparel", icon: TShirtIcon },
  { name: "Education", icon: Mortarboard01Icon },
  { name: "Financial Services", icon: Dollar01Icon },
  { name: "Food and Beverage", icon: Restaurant01Icon },
  { name: "Pharmaceuticals", icon: Medicine02Icon },
  { name: "Social Media", icon: HashtagIcon },
  { name: "Technology", icon: CpuIcon },
  { name: "Travel and Tourism", icon: Airplane01Icon },
  { name: "Instruments", icon: MusicNote01Icon },
  { name: "Animals", icon: RabbitIcon },
  { name: "Games", icon: GameController01Icon },
  { name: "Universities", icon: School01Icon },
];

export default categories;
