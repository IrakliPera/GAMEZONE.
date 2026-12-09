import { Search, X } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  ariaLabel?: string;
}

function SearchBar({
  value,
  onChange,
  placeholder = "Search...",
  ariaLabel = "Search",
}: SearchBarProps) {
  return (
    <div className="relative w-full max-w-md">
      <Search
        size={20}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
      />

      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="w-full rounded-xl border border-white/10 bg-[#151520] py-4 pl-12 pr-12 text-white outline-none transition placeholder:text-gray-500 focus:border-purple-500"
      />

      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-white"
        >
          <X size={18} />
        </button>
      )}
    </div>
  );
}

export default SearchBar;
