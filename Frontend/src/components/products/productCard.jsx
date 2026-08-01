import { Heart, ShoppingCart, Star } from "lucide-react";

const ProductCart = ({ productData }) => {
  const {
    title,
    category,
    images,
    currentPrice,
    basePrice,
    averageRating,
    discountPercentage,
    stock,
  } = productData;

  const hasDiscount = basePrice > currentPrice;

  return (
    <li
      className="
        group
        flex h-full flex-col
        overflow-hidden
        rounded-2xl
        border border-gray-100
        bg-white
        shadow-sm
        transition-all duration-200
        hover:-translate-y-1
        hover:shadow-lg
      "
    >
      {/* Product Image */}
      <div className="relative h-34 bg-gray-50">

        {/* Discount */}
        {discountPercentage > 0 && (
          <span
            className="
              absolute left-3 top-3 z-10
              rounded-lg
              bg-blue-600
              px-2 py-1
              text-[10px]
              font-semibold
              text-white
            "
          >
            {Math.round(discountPercentage)}% OFF
          </span>
        )}

        {/* Wishlist */}
        <button
          type="button"
          onClick={(e) => e.stopPropagation()}
          className="
            absolute right-3 top-3 z-10
            flex h-5 w-5
            items-center justify-center
            rounded-full
            bg-white
            text-gray-400
            shadow-sm
            transition
            hover:text-blue-600
          "
          aria-label="Add to wishlist"
        >
          <Heart size={16} />
        </button>

        {/* Image */}
        <img
          src={images?.[0]?.url}
          loading="lazy"
          alt={title}
          className="
            h-full w-full
            object-contain
            p-2
            transition-transform duration-300
            group-hover:scale-105
          "
        />
      </div>

      {/* Product Details */}
      <div className="flex flex-1 flex-col p-2">

        {/* Title */}
        <h2
          className="
            line-clamp-2
            min-h-[35px]
            text-sm
            font-semibold
            leading-5
            text-gray-900
          "
          title={title}
        >
          {title}
        </h2>

        {/* Category */}
        <p className="mt-1 truncate text-xs text-gray-400">
          {category}
        </p>

        {/* Rating */}
        <div className="mt-1 flex items-center gap-1">
          <Star
            size={14}
            className="fill-yellow-400 text-yellow-400"
          />

          <span className="text-xs font-medium text-gray-600">
            {averageRating ?? "0"}
          </span>
        </div>

        {/* Price */}
        <div className="mt-2 flex items-center gap-2">
          <span className="text-lg font-bold text-gray-900">
            ₹{currentPrice?.toLocaleString("en-IN")}
          </span>

          {hasDiscount && (
            <span className="text-xs text-gray-400 line-through">
              ₹{basePrice?.toLocaleString("en-IN")}
            </span>
          )}
        </div>

        {/* Stock */}
        <p
          className={`mt-1 text-xs font-medium ${
            stock > 0 ? "text-green-600" : "text-red-500"
          }`}
        >
          {stock > 0 ? `${stock} in stock` : "Out of stock"}
        </p>

        {/* Add to Cart */}
        <button
          type="button"
          disabled={stock <= 0}
          onClick={(e) => e.stopPropagation()}
          className="
            mt-2
            flex h-7 w-full
            items-center justify-center gap-2
            rounded-lg
            bg-blue-600
            text-xs font-semibold
            text-white
            transition
            hover:bg-blue-700
            disabled:cursor-not-allowed
            disabled:bg-gray-200
            disabled:text-gray-400
          "
        >
          <ShoppingCart size={15} />
          {stock > 0 ? "Add to Cart" : "Out of Stock"}
        </button>

      </div>
    </li>
  );
};

export default ProductCart;

// const ProductCart = (props) => {
//   console.log(props);

//   const { productData} = props;

//   console.log(productData.images);

//     return (

//          <li
//       className="bg-white rounded-2xl h-full shadow-md hover:shadow-xl transition p-4 flex flex-col gap-3"
//     >
//       <figure className="w-full h-48 flex items-center justify-center bg-gray-100 rounded-xl overflow-hidden">
//         <img
//   src={productData.images?.[0].url}
//   loading="lazy"
//   alt={productData.title}
//   className="h-full w-full object-contain hover:scale-105 transition"
// />
//       </figure>

//       <h2 className="text-lg font-semibold line-clamp-2">
//         {productData.title}
//       </h2>

//       <p className="text-sm text-gray-500">
//         Category: {productData.category}
//       </p>

//       <p className="text-xl font-bold text-green-600">
//         ₹ {productData.price}
//       </p>

//       <p className="text-sm text-red-500">
//         Discount: {productData.discountPercentage}%
//       </p>

//       <p className="text-sm text-yellow-500">
//         ⭐ {productData.rating}
//       </p>

//       <button
//         onClick={(e) => {
//           e.stopPropagation();
//         }}
        
//         className="mt-auto bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
//       >
//         add to cart
        
//       </button>
//     </li>

//     )
// }

// export default ProductCart;