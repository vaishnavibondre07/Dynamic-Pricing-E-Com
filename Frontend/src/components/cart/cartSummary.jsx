const formatPrice = (price) =>
  Number(price).toLocaleString("en-IN", {
    style: "currency", currency: "INR",
  });

const CartSummary = ({ items }) => {
  const subtotal = items.reduce(
    (total, { product, quantity }) => total + product.currentPrice * quantity, 0
  );

  const savings = items.reduce(
    (total, { product, quantity }) =>
      total + Math.max(0, (product.basePrice ?? product.currentPrice) - product.currentPrice) * quantity, 0
  );

  return (
    <aside className="rounded-xl border border-gray-200 bg-white p-5">
      <h2 className="mb-4 font-semibold text-gray-900">Order Summary</h2>
      <div className="space-y-3 text-sm text-gray-600">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span>Total Savings</span>
          <span className="text-green-600">{formatPrice(savings)}</span>
        </div>
        <div className="flex justify-between border-t border-gray-200 pt-4 font-semibold text-gray-900">
          <span>Total Amount</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
      </div>
      <button disabled className="mt-5 w-full rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50">
        Proceed to Checkout
      </button>
    </aside>
  );
};

export default CartSummary;