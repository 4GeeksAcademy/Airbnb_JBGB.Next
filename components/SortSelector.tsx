interface SortSelectorProps {
  sortOrder: "asc" | "desc";
  onSortChange: (order: "asc" | "desc") => void;
}

const SortSelector = ({ sortOrder, onSortChange }: SortSelectorProps) => {
  return (
    <div className="flex items-center gap-2 px-4 pb-3">
      <span className="text-xs font-medium text-gray-500">Ordenar:</span>
      <button
        onClick={() => onSortChange("asc")}
        className={`rounded-full px-3 py-1.5 text-xs transition-colors ${
          sortOrder === "asc"
            ? "bg-black text-white"
            : "border border-gray-300 bg-white text-gray-700 hover:border-gray-400"
        }`}
      >
        Precio: menor a mayor
      </button>
      <button
        onClick={() => onSortChange("desc")}
        className={`rounded-full px-3 py-1.5 text-xs transition-colors ${
          sortOrder === "desc"
            ? "bg-black text-white"
            : "border border-gray-300 bg-white text-gray-700 hover:border-gray-400"
        }`}
      >
        Precio: mayor a menor
      </button>
    </div>
  );
};

export default SortSelector;
