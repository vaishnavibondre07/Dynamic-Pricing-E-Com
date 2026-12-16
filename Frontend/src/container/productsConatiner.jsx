import { useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";

import Sidebar from "../layouts/Sidebar";
import Navbar from "../layouts/Navbar";
import MobileMenuButton from "../components/dashboard/MobileMenu";
import ProductGrid from "../components/products/productGrid";
import ProductPagination from "../components/products/productPagination";
import ProductFilters from "../components/products/projectFilters";
import ProductSort from "../components/products/productSort";
import { useGetProductsQuery } from "../features/productApi";
import useDebounce from "../hooks/useDebounce";

const initialFilters = {
  category: "",
  brand: "",
  minPrice: "",
  maxPrice: "",
};

const ProductsContainer = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [filterKey, setFilterKey] = useState(0);
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState("newest");
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState(initialFilters);

  const debouncedSearch = useDebounce(search.trim(), 500);
  const [previousSearch, setPreviousSearch] = useState(debouncedSearch);

  if (previousSearch !== debouncedSearch) {
    setPreviousSearch(debouncedSearch);
    setPage(1);
  }

  const limit = 12;
  const activeFilters = Object.values(filters).filter(
    (value) => value !== "" && value != null
  ).length;

  const handleApplyFilters = (newFilters) => {
    setFilters(newFilters);
    setPage(1);
    setShowFilters(false);
  };

  const handleSortChange = (value) => {
    setSort(value);
    setPage(1);
  };

  const clearFilters = () => {
    setFilters(initialFilters);
    setFilterKey((prev) => prev + 1);
    setPage(1);
  };

  const { currentData: data, isLoading, isFetching, isError, refetch } =
    useGetProductsQuery({
      page: previousSearch !== debouncedSearch ? 1 : page,
      limit,
      ...filters,
      sort,
      search: debouncedSearch,
    });

  const products = data?.products ?? [];
  const totalPages = data?.pagination?.totalPages ?? data?.totalPages ?? 0;
  const totalProducts = data?.pagination?.totalProducts ?? data?.totalProducts;

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <MobileMenuButton onClick={() => setIsSidebarOpen(true)} />

      <div className="min-w-0 lg:ml-[260px]">
        <Navbar onMenuClick={() => setIsSidebarOpen(true)} />

        <main className="mx-auto max-w-[1500px] p-4 sm:p-5">

          {/* Page heading */}
          <div className="mb-4">
            <h1 className="text-2xl font-bold text-gray-900">
              Explore Products
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Discover products at smarter prices.
            </p>
          </div>

          {/* Product toolbar */}
          <section className="rounded-xl border border-gray-200 bg-white p-3">

            <div className="grid grid-cols-1 items-center gap-3 xl:grid-cols-[minmax(0,1fr)_auto_auto]">

              {/* Search */}
              <div className="relative min-w-0 w-full">
                <Search
                  size={18}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search products..."
                  aria-label="Search products"
                  className="h-10 w-full rounded-lg border border-gray-200 bg-gray-50 pl-10 pr-9 text-sm outline-none focus:border-blue-400"
                />

                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              {/* Filter button */}
              <button
                type="button"
                onClick={() => setShowFilters((prev) => !prev)}
                aria-expanded={showFilters}
                className={`flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-lg border px-4 text-sm font-medium ${
                  showFilters || activeFilters
                    ? "border-blue-200 bg-blue-50 text-blue-600"
                    : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                }`}
              >
                <SlidersHorizontal size={16} />
                Filters

                {activeFilters > 0 && (
                  <span className="rounded-full bg-blue-600 px-1.5 text-xs text-white">
                    {activeFilters}
                  </span>
                )}
              </button>

              {/* Sorting */}
              <div className="min-w-[160px] w-full">
                <ProductSort
                  sort={sort}
                  onSortChange={handleSortChange}
                />
              </div>
            </div>

            {/* Collapsible filter panel */}
            <div className={showFilters ? "mt-3 border-t border-gray-100 pt-3" : "hidden"}>
              <ProductFilters
                key={filterKey}
                onApply={handleApplyFilters}
              />
            </div>
          </section>

          {/* Product count */}
          <div className="flex items-center justify-between gap-3 py-4">
            <p className="text-sm text-gray-500">
              {isError
                ? "Unable to load products"
                : search.trim() !== debouncedSearch
                ? "Searching..."
                : isFetching && !data
                ? "Loading products..."
                : `${totalProducts ?? products.length} products found`}
            </p>

            {activeFilters > 0 && (
              <button
                type="button"
                onClick={clearFilters}
                className="flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-800"
              >
                <X size={14} />
                Clear filters
              </button>
            )}
          </div>

          {/* Products */}
          <ProductGrid
            products={products}
            isLoading={isLoading || (isFetching && !data)}
            isError={isError}
            refetch={refetch}
            limit={limit}
          />

          {/* Pagination */}
          {!isError && totalPages > 1 && (
            <ProductPagination
              page={page}
              totalPages={totalPages}
              setPage={setPage}
              isFetching={isFetching}
            />
          )}
        </main>
      </div>
    </div>
  );
};

export default ProductsContainer;