import { Search, X } from "lucide-react";
import { useState } from "react";
import useDebounce from "../hooks/useDebounce.js";
import { useGetProductsQuery } from "../features/productApi.js";

const SearchBar = () => {
  const [search, setSearch] = useState("");

  // Debounce search input by 500ms
  const debouncedSearch = useDebounce(search, 500);

  const {
    data,
    isFetching,
  } = useGetProductsQuery(
    {
      search: debouncedSearch,
      page: 1,
      limit: 20,
    },
    {
      skip: !debouncedSearch.trim(),
    }
  );

  const products = data?.products || [];

  const handleClear = () => {
    setSearch("");
  };

  return (
    <div className="relative w-full">

      {/* Search Icon */}
      <Search
        size={19}
        strokeWidth={2}
        className="
          pointer-events-none
          absolute left-4 top-1/2
          -translate-y-1/2
          text-gray-400
        "
      />

      {/* Search Input */}
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search products, brands, categories..."
        className="
          h-12 w-full
          rounded-xl
          border border-gray-200
          bg-white
          pl-11 pr-11
          text-sm text-gray-800
          outline-none
          transition-all
          placeholder:text-gray-400
          focus:border-blue-400
          focus:ring-4
          focus:ring-blue-50
        "
      />

      {/* Loading Spinner */}
      {isFetching && debouncedSearch && (
        <div className="absolute right-12 top-1/2 -translate-y-1/2">
          <div
            className="
              h-4 w-4
              animate-spin
              rounded-full
              border-2
              border-gray-200
              border-t-blue-600
            "
          />
        </div>
      )}

      {/* Clear Button */}
      {search && !isFetching && (
        <button
          type="button"
          onClick={handleClear}
          className="
            absolute right-3 top-1/2
            flex h-7 w-7
            -translate-y-1/2
            items-center justify-center
            rounded-lg
            text-gray-400
            transition
            hover:bg-gray-100
            hover:text-gray-600
          "
          aria-label="Clear search"
        >
          <X size={16} />
        </button>
      )}

    </div>
  );
};

export default SearchBar;