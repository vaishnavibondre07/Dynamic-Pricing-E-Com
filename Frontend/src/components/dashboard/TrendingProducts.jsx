import { useGetProductsQuery } from "../../features/productApi.js";
import ProductCard from "../products/productCard.jsx";
import { Link } from "react-router-dom";

const TrendingProducts = () => {
  const {
    data,
    isLoading,
    isError,
  } = useGetProductsQuery({
    page: 1,
    limit: 4,
  });

  const products = data?.products || [];

  console.log("Trending Products Data:", data);

  return (
    <section>
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-blue-500">
            Discover
          </p>

          <h2 className="mt-0.5 text-lg font-bold text-gray-900">
            Trending Products
          </h2>
        </div>

        <Link
           to="/products"
           className="text-xs font-semibold text-blue-600 transition hover:text-blue-700"
        >
           View all →
        </Link>
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-[280px] animate-pulse rounded-2xl bg-gray-100"
            />
          ))}
        </div>
      )}

      {/* Error */}
      {isError && (
        <div className="rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-500">
          Unable to load products.
        </div>
      )}

      {/* Products */}
      {!isLoading && !isError && (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product._id}
              productData={product}
            />
          ))}
        </div>
      )}

      {/* No Products */}
      {!isLoading && !isError && products.length === 0 && (
        <div className="rounded-2xl border border-gray-100 bg-white p-8 text-center">
          <p className="text-sm text-gray-500">
            No products available right now.
          </p>
        </div>
      )}
    </section>
  );
};

export default TrendingProducts;