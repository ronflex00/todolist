type Props = {
  onClick: () => void;
};

export function FloatingActionButton({ onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-brand-600 to-brand-500 text-2xl font-bold text-white shadow-lg transition hover:scale-110 active:scale-95 dark:from-brand-700 dark:to-brand-600 sm:hidden"
      title="Nouvelle tâche"
    >
      ➕
    </button>
  );
}
