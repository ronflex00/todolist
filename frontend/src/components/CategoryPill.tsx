import { getCategoryByLabel } from "../constants/categories";

type Props = {
  category: string | null | undefined;
  size?: "sm" | "md";
};

export function CategoryPill({ category, size = "md" }: Props) {
  const cat = getCategoryByLabel(category);
  if (!cat) {
    return (
      <span className={`inline-flex items-center gap-1 rounded-full font-medium ${size === "sm" ? "px-2 py-0.5 text-xs" : "px-2.5 py-1 text-sm"} bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400`}>
        🏷️ Sans catégorie
      </span>
    );
  }

  const sizeClass = size === "sm" ? "px-2 py-0.5 text-xs" : "px-2.5 py-1 text-sm";

  return (
    <span className={`inline-flex items-center gap-1 rounded-full font-medium ${sizeClass} bg-gradient-to-r ${cat.color} text-white shadow-sm`}>
      {cat.emoji} {cat.label}
    </span>
  );
}
