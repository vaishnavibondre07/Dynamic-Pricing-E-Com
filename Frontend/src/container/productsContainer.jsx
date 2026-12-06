import { useState } from "react";
import Sidebar from "../layouts/Sidebar";
import Navbar from "../layouts/Navbar";
import MobileMenuButton from "../components/dashboard/MobileMenu";
import ProductGrid from "../components/products/productGrid";
import ProductPagination from "../components/products/productPagination";
import { useGetProductsQuery } from "../features/productApi";
import ProductFilters from "../components/products/projectFilters";
import ProductSort from "../components/products/productSort";

const ProductsContainer = () => {

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState("newest");
  const [filters, setFilters] = useState({
    category: "",
    brand: "",
    minPrice: "",
    maxPrice: "",
});

  const limit = 12;

  const handleApplyFilters = (newFilters) => {

    setFilters(newFilters);

    // Start from the first page after filtering
    setPage(1);
};
const handleSortChange = (value) => {

    setSort(value);

    // Reset pagination
    setPage(1);
};

  // Fetch products
  const {
    currentData: data,
    isLoading,
    isFetching,
    isError,
    refetch,
} = useGetProductsQuery({
    page,
    limit,
    ...filters,
    sort,
});

 

  const products = data?.products || [];

  const totalPages =
    data?.pagination?.totalPages ?? data?.totalPages;

  const totalProducts = data?.pagination?.totalProducts;

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Mobile Menu */}
      <MobileMenuButton
        onClick={() => setIsSidebarOpen(true)}
      />

      {/* Main Area */}
      <div className="lg:ml-[260px]">

        {/* Navbar */}
        <Navbar
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        {/* Products Content */}
        <main className="p-4 sm:p-6 lg:p-8">

          {/* Page Heading */}
          <section className="mb-6">

            <h1 className="text-2xl font-bold text-gray-900">
              All Products
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Explore products and discover smarter prices.
            </p>

          </section>

  
          {/* Product Filters */}
<ProductFilters onApply={handleApplyFilters} />

{/* Product Count and Sorting */}
<div className="mb-4 flex flex-wrap items-center justify-between gap-3">

    <p className="text-sm text-gray-500">
        {totalProducts !== undefined ? (
            <>
                <span className="font-semibold text-gray-800">
                    {totalProducts}
                </span>{" "}
                products found
            </>
        ) : (
            isFetching ? "Loading products..." : ""
        )}
    </p>

    <ProductSort
        sort={sort}
        onSortChange={handleSortChange}
    />

</div>

{/* Product Grid */}
<ProductGrid
    products={products}
    isLoading={isLoading || (isFetching && !data)}
    isError={isError}
    refetch={refetch}
    limit={limit}
/>
          {/* Pagination */}
          {!isError && (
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


// import { useState } from "react";
// import Sidebar from "../layouts/Sidebar";
// import Navbar from "../layouts/Navbar";
// import MobileMenuButton from "../components/dashboard/MobileMenu";
// import ProductGrid from "../components/products/productGrid";

// const ProductsContainer = () => {

//  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
//  const [page, setPage] = useState(1);  
  

//   return (
//     <div className="min-h-screen bg-gray-50">

//       {/* Sidebar */}
//       <Sidebar
//         isOpen={isSidebarOpen}
//         onClose={() => setIsSidebarOpen(false)}
//       />

//       {/* Mobile Menu */}
//       <MobileMenuButton
//         onClick={() => setIsSidebarOpen(true)}
//       />

//       {/* Main Area */}
//       <div className="lg:ml-[260px]">

//         {/* Navbar */}
//         <Navbar
//           onMenuClick={() => setIsSidebarOpen(true)}
//         />

//         {/* Products Content */}
//         <main className="p-4 sm:p-6 lg:p-8">

//           {/* Page Heading */}
//           <section className="mb-6">

//             <h1 className="text-2xl font-bold text-gray-900">
//               All Products
//             </h1>

//             <p className="mt-1 text-sm text-gray-500">
//               Explore products and discover smarter prices.
//             </p>

//           </section>

//           {/* Product Filters and Sorting */}

//           {/* Product Grid */}
//             <ProductGrid page={page} limit={12} />

//           {/* Pagination */}

//         </main>

//       </div>

//     </div>
//   );
// };

// export default ProductsContainer;