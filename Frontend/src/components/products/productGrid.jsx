import ProductCard from "./ProductCard";

const ProductGrid = ({
  products = [],
  isLoading,
  isError,
  refetch,
  limit = 12,
}) => {

  // Loading state
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">

        {Array.from({ length: limit }).map((_, index) => (
          <div
            key={index}
            className="h-[280px] animate-pulse rounded-2xl bg-gray-200"
          />
        ))}

      </div>
    );
  }

  // Error state
  if (isError) {
    return (
      <div className="rounded-xl border border-red-100 bg-red-50 p-8 text-center">

        <p className="text-sm font-medium text-red-500">
          Unable to load products.
        </p>

        <button
          onClick={refetch}
          className="mt-3 rounded-lg bg-red-100 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-200"
        >
          Try again
        </button>

      </div>
    );
  }

  // Empty state
  if (products.length === 0) {
    return (
      <div className="rounded-2xl border border-gray-100 bg-white p-10 text-center">

        <h3 className="font-semibold text-gray-800">
          No products found
        </h3>

        <p className="mt-1 text-sm text-gray-500">
          Products are currently unavailable.
        </p>

      </div>
    );
  }

  // Display products
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">

      {products.map((product) => (
        <ProductCard
          key={product._id}
          productData={product}
        />
      ))}

    </div>
  );
};

export default ProductGrid;