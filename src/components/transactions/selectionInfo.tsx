interface SelectionInfoProps {
  selectedCount: number;
  onClearSelection: () => void;
}

export function SelectionInfo({ selectedCount, onClearSelection }: SelectionInfoProps) {
  if (selectedCount === 0) return null;

  return (
    <div className="hidden lg:flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg gap-2">
      <span className="text-sm text-green-800">
        {selectedCount} transaction{selectedCount !== 1 ? 's' : ''} selected
      </span>
      <button 
        onClick={onClearSelection}
        className="text-sm text-green-600 cursor-pointer hover:text-green-800 font-medium text-left sm:text-right"
      >
        Clear selection
      </button>
    </div>
  );
}