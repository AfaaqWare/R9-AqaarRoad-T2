type Props = { label: string; selected: boolean; onToggle: () => void };

export default function ToggleChip({ label, selected, onToggle }: Props) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onToggle}
      className={`focus-ring h-10 cursor-pointer rounded-md border border-gold/60 text-sm font-semibold transition-colors hover:bg-tab-active hover:text-blue-light ${selected ? 'bg-tab-active text-blue-light' : 'bg-panel'}`}
    >
      {label}
    </button>
  );
}