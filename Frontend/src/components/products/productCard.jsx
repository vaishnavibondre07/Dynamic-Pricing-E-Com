const ProductCart = (props) => {
  console.log(props);

  const { productData} = props;

  console.log(productData.images);

    return (

         <li
      className="bg-white rounded-2xl h-full shadow-md hover:shadow-xl transition p-4 flex flex-col gap-3"
    >
      <figure className="w-full h-48 flex items-center justify-center bg-gray-100 rounded-xl overflow-hidden">
        <img
  src={productData.images?.[0].url}
  loading="lazy"
  alt={productData.title}
  className="h-full w-full object-contain hover:scale-105 transition"
/>
      </figure>

      <h2 className="text-lg font-semibold line-clamp-2">
        {productData.title}
      </h2>

      <p className="text-sm text-gray-500">
        Category: {productData.category}
      </p>

      <p className="text-xl font-bold text-green-600">
        ₹ {productData.price}
      </p>

      <p className="text-sm text-red-500">
        Discount: {productData.discountPercentage}%
      </p>

      <p className="text-sm text-yellow-500">
        ⭐ {productData.rating}
      </p>

      <button
        onClick={(e) => {
          e.stopPropagation();
        }}
        
        className="mt-auto bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
      >
        add to cart
        
      </button>
    </li>

    )
}

export default ProductCart;