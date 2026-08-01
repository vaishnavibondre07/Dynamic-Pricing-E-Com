import { NavLink } from "react-router-dom";
import { Home, Grid2X2, TrendingDown, Tag, Heart, Package, User, Headphones, LogOut, X, ShoppingBag,
} from "lucide-react";

const navItems = [
  {
    name: "Home",
    path: "/",
    icon: Home,
  },
  {
    name: "Categories",
    path: "/categories",
    icon: Grid2X2,
  },
  {
    name: "Price Drops",
    path: "/price-drops",
    icon: TrendingDown,
  },
  {
    name: "Deals",
    path: "/deals",
    icon: Tag,
  },
  {
    name: "Wishlist",
    path: "/wishlist",
    icon: Heart,
  },
  {
    name: "Orders",
    path: "/orders",
    icon: Package,
  },
  {
    name: "Profile",
    path: "/profile",
    icon: User,
  },

  {
    name: "Support",
    path: "/support",
    icon: Headphones,
  },
];



const Sidebar = ({ isOpen, onClose }) => {
  const handleLogout = () => {
    // Add your RTK logout logic here
  };

  return (
    <>
      {/* Mobile Overlay */}
      <div
        onClick={onClose}
        className={`
          fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px]
          transition-opacity duration-300
          lg:hidden
          ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"}
        `}
      />

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-50
          flex h-screen w-[260px] flex-col
          border-r border-gray-200 bg-white
          transition-transform duration-300 ease-in-out

          lg:translate-x-0

          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Logo */}
        <div className="flex h-[76px] items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-white">
              <ShoppingBag size={20} strokeWidth={2.2} />
            </div>

            <div>
              <h1 className="text-[17px] font-bold tracking-tight text-blue-900">
                SmartShop
              </h1>

              <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-blue-400">
                Shop smarter
              </p>
            </div>
          </div>

          {/* Mobile Close */}
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-blue-500 transition hover:bg-blue-100 hover:text-blue-900 lg:hidden"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        {/* Divider */}
        <div className="mx-5 border-t border-gray-100" />

        {/* Main Navigation */}
        <nav className="flex-1 overflow-y-auto px-4 py-6">
          <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-blue-400">
            Menu
          </p>

          <div className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `
                    group flex items-center gap-3 rounded-xl px-3.5 py-3
                    text-sm font-medium
                    transition-all duration-200

                    ${
                      isActive
                        ? "bg-blue-900 text-white shadow-sm"
                        : "text-blue-600 hover:bg-blue-100 hover:text-blue-900"
                    }
                    `
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        size={19}
                        strokeWidth={isActive ? 2.3 : 2}
                        className="shrink-0"
                      />

                      <span>{item.name}</span>
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>
        </nav>

        {/* Bottom Navigation */}
        <div className="px-4 pb-5">
          <div className="mb-4 border-t border-gray-100" />

          <button
            onClick={handleLogout}
            className="
              mt-1 flex w-full items-center gap-3 rounded-xl
              px-3.5 py-3 text-sm font-medium
              text-blue-600 transition-all duration-200
              hover:bg-red-50 hover:text-red-600
            "
          >
            <LogOut size={19} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;