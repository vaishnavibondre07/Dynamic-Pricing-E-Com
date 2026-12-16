import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, TrendingDown, TrendingUp } from "lucide-react";

const formatPrice = (price) =>
  Number(price).toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
  });

const CartItem = ({ item, onQuantityChange, onRemove }) => {
  const { product, quantity, priceAtAdd } = item;
  const { _id, title, images, currentPrice, stock, brand } = product;

  const priceDifference = currentPrice - (priceAtAdd ?? currentPrice);
  const outOfStock = stock <= 0;

  return (
    <div className="flex flex-col gap-4 border-b border-gray-100 py-4 sm:flex-row">

      {/* Product image */}
      <Link to={`/dashboard/products/${_id}`}>
        <img
          src={images?.[0]?.url}
          alt={title}
          className="h-28 w-28 rounded-lg bg-gray-50 object-contain p-2"
        />
      </Link>

      {/* Product information */}
      <div className="min-w-0 flex-1">
        <p className="text-xs text-gray-500">{brand}</p>

        <Link
          to={`/dashboard/products/${_id}`}
          className="text-sm font-semibold text-gray-800 hover:text-blue-600"
        >
          {title}
        </Link>

        <p className="mt-1 font-semibold text-gray-900">
          {formatPrice(currentPrice)}
        </p>

        <p className={`mt-1 text-xs ${outOfStock ? "text-red-600" : "text-green-600"}`}>
          {outOfStock ? "Out of stock" : `${stock} available`}
        </p>

        {quantity > stock && (
          <p className="mt-1 text-xs text-red-600">
            Selected quantity exceeds available stock.
          </p>
        )}

        {/* Dynamic price notification */}
        {priceDifference !== 0 && (
          <div className={`mt-2 flex items-center gap-1 text-xs ${
            priceDifference < 0 ? "text-green-600" : "text-orange-600"
          }`}>
            {priceDifference < 0
              ? <TrendingDown size={14} />
              : <TrendingUp size={14} />}
            Price {priceDifference < 0 ? "decreased" : "increased"} by{" "}
            {formatPrice(Math.abs(priceDifference))}
          </div>
        )}

        {/* Quantity controls */}
        <div className="mt-3 flex items-center gap-4">
          <div className="flex items-center rounded-lg border border-gray-200">
            <button
              type="button"
              aria-label="Decrease quantity"
              disabled={quantity <= 1}
              onClick={() => onQuantityChange(_id, quantity - 1)}
              className="p-2 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Minus size={14} />
            </button>

            <span className="min-w-8 text-center text-sm font-medium">
              {quantity}
            </span>

            <button
              type="button"
              aria-label="Increase quantity"
              disabled={quantity >= stock}
              onClick={() => onQuantityChange(_id, quantity + 1)}
              className="p-2 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Plus size={14} />
            </button>
          </div>

          <button
            type="button"
            onClick={() => onRemove(_id)}
            className="flex items-center gap-1 text-xs text-gray-500 hover:text-red-600"
          >
            <Trash2 size={15} />
            Remove
          </button>
        </div>
      </div>

      {/* Item total */}
      <div className="sm:text-right">
        <p className="text-xs text-gray-500">Total</p>
        <p className="mt-1 font-semibold text-gray-900">
          {formatPrice(currentPrice * quantity)}
        </p>
      </div>
    </div>
  );
};

export default CartItem;