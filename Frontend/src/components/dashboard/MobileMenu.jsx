import { Menu } from "lucide-react";

const MobileMenuButton = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="
        fixed left-4 top-4 z-30
        flex h-10 w-10 items-center justify-center
        rounded-xl border border-gray-200
        bg-white text-gray-700 shadow-sm
        transition
        hover:bg-gray-50
        lg:hidden
      "
      aria-label="Open menu"
    >
      <Menu size={21} />
    </button>
  );
};

export default MobileMenuButton;