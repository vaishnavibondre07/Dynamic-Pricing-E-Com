import { useState } from "react";
import { ShoppingCart, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Sidebar from "../layouts/Sidebar";
import Navbar from "../layouts/Navbar";
import MobileMenuButton from "../components/dashboard/MobileMenu";
import CartItem from "../components/cart/cartItem";
import CartSummary from "../components/cart/cartSummary";
import { updateQuantity, removeFromCart } from "../features/cartSlice";

const CartContainer = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const totalItems = items.reduce((total, item) => total + item.quantity, 0);

  const handleQuantityChange = (productId, quantity) => {
    dispatch(updateQuantity({ productId, quantity }));
  };

  const handleRemove = (productId) => {
    dispatch(removeFromCart(productId));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <MobileMenuButton onClick={() => setIsSidebarOpen(true)} />

      <div className="lg:ml-[260px]">
        <Navbar onMenuClick={() => setIsSidebarOpen(true)} />
        <main className="mx-auto max-w-[1300px] p-4 sm:p-5">
          <Link to="/dashboard/products" className="mb-4 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600">
            <ArrowLeft size={16} /> Continue Shopping
          </Link>

          <div className="mb-5">
            <h1 className="text-2xl font-bold text-gray-900">Shopping Cart</h1>
            <p className="mt-1 text-sm text-gray-500">Review and manage your selected products.</p>
          </div>

          <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_300px]">
            {/* Cart Items */}
            <section className="rounded-xl border border-gray-200 bg-white p-4">
              <h2 className="border-b border-gray-100 pb-3 font-semibold text-gray-800">
                Cart Items ({totalItems})
              </h2>

              {items.length > 0 ? (
                items.map((item) => (
                  <CartItem
                    key={item.product._id}
                    item={item}
                    onQuantityChange={handleQuantityChange}
                    onRemove={handleRemove}
                  />
                ))
              ) : (
                <div className="flex flex-col items-center py-12">
                  <div className="mb-4 rounded-full bg-blue-50 p-5 text-blue-600">
                    <ShoppingCart size={32} />
                  </div>
                  <h3 className="font-semibold text-gray-800">Your cart is empty</h3>
                  <p className="mt-1 text-sm text-gray-500">Add products to start shopping.</p>
                  <Link to="/dashboard/products" className="mt-5 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700">
                    Explore Products
                  </Link>
                </div>
              )}
            </section>

            <CartSummary items={items} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default CartContainer;