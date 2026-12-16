import { Heart, ShoppingCart, Menu } from "lucide-react";
import { Link } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import { useSelector } from "react-redux";


const Navbar = ({ onMenuClick }) => {

  const cartCount = useSelector((state) =>
  state.cart.items.reduce((total, item) => total + item.quantity, 0)
);

  return (
    <header
      className="
        sticky top-0 z-30
        h-[72px]
        border-b border-gray-100
        bg-white/95
        backdrop-blur-md
      "
    >
      <div className="flex h-full items-center gap-4 px-4 sm:px-6 lg:px-8">

        {/* Mobile Menu */}
        <button
          onClick={onMenuClick}
          className="
            flex h-10 w-10 shrink-0
            items-center justify-center
            rounded-xl
            text-blue-600
            hover:bg-blue-50
            lg:hidden
          "
        >
          <Menu size={22} />
        </button>

        {/* Search */}
        <div className="max-w-[520px] flex-1">
          <SearchBar />
        </div>

        {/* Actions */}
        <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2">

          {/* Wishlist */}
          <Link
            to="/wishlist"
            className="
              flex h-10 w-10
              items-center justify-center
              rounded-xl
              text-blue-600
              hover:bg-blue-50
            "
          >
            <Heart size={21} />
          </Link>

          {/* Cart */}
        <Link
            to="/dashboard/cart"
            aria-label={`Shopping cart, ${cartCount} items`}
            className="relative flex h-10 w-10 items-center justify-center rounded-xl text-blue-600 hover:bg-blue-50"
        >
           <ShoppingCart size={21} />
             {cartCount > 0 && (
               <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-semibold text-white">
                   {cartCount}
               </span>
              )}
        </Link>

        </div>
      </div>
    </header>
  );
};

export default Navbar;

