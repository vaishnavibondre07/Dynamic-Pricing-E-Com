import { Heart, ShoppingCart, Menu } from "lucide-react";
import { Link } from "react-router-dom";
import SearchBar from "../components/SearchBar";

const Navbar = ({ onMenuClick }) => {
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
            to="/cart"
            className="
              flex h-10 w-10
              items-center justify-center
              rounded-xl
              text-blue-600
              hover:bg-blue-50
            "
          >
            <ShoppingCart size={21} />
          </Link>

          {/* Profile */}
          <Link
            to="/profile"
            className="
              flex h-9 w-9
              items-center justify-center
              rounded-full
              bg-blue-100
              text-sm font-semibold
              text-blue-600
            "
          >
            V
          </Link>

        </div>
      </div>
    </header>
  );
};

export default Navbar;



// import { Heart, ShoppingCart, Menu } from "lucide-react";
// import { Link } from "react-router-dom";

// const Navbar = ({ onMenuClick }) => {
//   return (
//     <header
//       className="
//         sticky top-0 z-30
//         h-[72px]
//         border-b border-gray-100
//         bg-white/95
//         backdrop-blur-md
//       "
//     >
//       <div className="flex h-full items-center justify-between px-4 sm:px-6 lg:px-8">

//         {/* Mobile Menu */}
//         <button
//           onClick={onMenuClick}
//           className="
//             flex h-10 w-10 items-center justify-center
//             rounded-xl
//             text-blue-600
//             transition
//             hover:bg-blue-50
//             lg:hidden
//           "
//           aria-label="Open sidebar"
//         >
//           <Menu size={22} />
//         </button>

//         {/* Right Section */}
//         <div className="ml-auto flex items-center gap-1 sm:gap-2">

//           {/* Wishlist */}
//           <Link
//             to="/wishlist"
//             className="
//               relative flex h-10 w-10
//               items-center justify-center
//               rounded-xl
//               text-blue-600
//               transition
//               hover:bg-blue-50
//             "
//             aria-label="Wishlist"
//           >
//             <Heart size={21} strokeWidth={2} />

//             <span
//               className="
//                 absolute right-0.5 top-0.5
//                 flex h-4 min-w-4 items-center justify-center
//                 rounded-full
//                 bg-blue-600 px-1
//                 text-[9px] font-semibold text-white
//               "
//             >
//               2
//             </span>
//           </Link>

//           {/* Cart */}
//           <Link
//             to="/cart"
//             className="
//               relative flex h-10 w-10
//               items-center justify-center
//               rounded-xl
//               text-blue-600
//               transition
//               hover:bg-blue-50
//             "
//             aria-label="Shopping cart"
//           >
//             <ShoppingCart size={21} strokeWidth={2} />

//             <span
//               className="
//                 absolute right-0.5 top-0.5
//                 flex h-4 min-w-4 items-center justify-center
//                 rounded-full
//                 bg-blue-600 px-1
//                 text-[9px] font-semibold text-white
//               "
//             >
//               3
//             </span>
//           </Link>

//           {/* Divider */}
//           <div className="mx-1 hidden h-7 w-px bg-gray-200 sm:block" />

//           {/* Profile */}
//           <Link
//             to="/profile"
//             className="
//               flex items-center gap-2
//               rounded-xl p-1.5
//               transition
//               hover:bg-blue-50
//             "
//           >
//             <div
//               className="
//                 flex h-9 w-9 items-center justify-center
//                 rounded-full
//                 bg-blue-100
//                 text-sm font-semibold
//                 text-blue-600
//               "
//             >
//               V
//             </div>
//           </Link>

//         </div>
//       </div>
//     </header>
//   );
// };

// export default Navbar;

