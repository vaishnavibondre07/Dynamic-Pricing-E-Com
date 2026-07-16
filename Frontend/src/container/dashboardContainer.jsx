import { useNavigate } from "react-router-dom";
import { useGetProductsQuery } from "../features/productApi";
import ProductCard from "../components/products/ProductCard";

const DashboardContainer = () => {
  const navigate = useNavigate();

  const {
    data,
    isLoading,
    error,
  } = useGetProductsQuery();

  const handleNavigate = (id) => {
    navigate(`/products/${id}`);
  };


  if (isLoading) {
    return (
      <div className="flex justify-center py-10">
        Loading products...
      </div>
    );
  }


  if (error) {
    return (
      <div className="flex justify-center py-10 text-red-500">
        <p>
        
        {error}
        </p>
      </div>
    );
  }

 const products = data?.products || []

 console.log(products);

  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {products.map((item) => (
         <ProductCard
            key={item._id}
            productData={item}

          />
      ))}
    </ul>
  );
};

export default DashboardContainer;