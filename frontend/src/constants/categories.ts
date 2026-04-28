export const CATEGORIES = [
  { id: "work", label: "Travail", emoji: "💼", color: "from-blue-400 to-blue-600" },
  { id: "school", label: "École", emoji: "🎓", color: "from-purple-400 to-purple-600" },
  { id: "personal", label: "Personnel", emoji: "👤", color: "from-pink-400 to-pink-600" },
  { id: "urgent", label: "Urgent", emoji: "🚨", color: "from-red-400 to-red-600" },
  { id: "admin", label: "Administratif", emoji: "📋", color: "from-yellow-400 to-yellow-600" },
  { id: "project", label: "Projet", emoji: "🚀", color: "from-green-400 to-green-600" },
  { id: "health", label: "Santé", emoji: "❤️", color: "from-rose-400 to-rose-600" },
  { id: "other", label: "Autre", emoji: "📌", color: "from-slate-400 to-slate-600" },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];

export const getCategoryByLabel = (label: string | null | undefined) => {
  if (!label) return null;
  return CATEGORIES.find((cat) => cat.label.toLowerCase() === label.toLowerCase());
};

export const getCategoryById = (id: string) => {
  return CATEGORIES.find((cat) => cat.id === id);
};

export const categoryLabels = CATEGORIES.map((cat) => cat.label);
