import { useState, useEffect, useRef } from "react";
import {
    ArrowDownUp,
    ChevronDown,
    Check,
    ArrowUp,
    ArrowDown,
    Star,
    Clock,
} from "lucide-react";

const sortOptions = [
    {
        label: "Newest Products",
        value: "newest",
        icon: Clock,
    },
    {
        label: "Price: Low to High",
        value: "price_asc",
        icon: ArrowUp,
    },
    {
        label: "Price: High to Low",
        value: "price_desc",
        icon: ArrowDown,
    },
    {
        label: "Highest Rated",
        value: "rating",
        icon: Star,
    },
];

const ProductSort = ({ sort, onSortChange }) => {

    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    const selectedOption =
        sortOptions.find((option) => option.value === sort) ||
        sortOptions[0];

    // Close dropdown when clicking outside or pressing Escape
    useEffect(() => {

        const handleClickOutside = (e) => {
            if (!dropdownRef.current?.contains(e.target)) {
                setIsOpen(false);
            }
        };

        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleKeyDown);
        };

    }, []);

    return (
        <div ref={dropdownRef} className="relative">

            {/* Dropdown Trigger */}
            <button
                type="button"
                aria-expanded={isOpen}
                aria-controls="product-sort-options"
                onClick={() => setIsOpen(!isOpen)}
                className={`
                    flex min-w-[210px] items-center gap-3
                    rounded-xl border bg-white px-3.5 py-2.5
                    text-sm transition-all duration-200
                    ${
                        isOpen
                            ? "border-blue-400 ring-2 ring-blue-50"
                            : "border-gray-200 hover:border-blue-300"
                    }
                `}
            >

                <ArrowDownUp
                    size={17}
                    className="shrink-0 text-blue-600"
                />

                <div className="flex-1 text-left">
                    <p className="text-[10px] font-medium text-gray-400">
                        Sort by
                    </p>

                    <p className="text-xs font-semibold text-gray-800">
                        {selectedOption.label}
                    </p>
                </div>

                <ChevronDown
                    size={16}
                    className={`text-gray-400 transition-transform duration-200
                    ${isOpen ? "rotate-180" : ""}`}
                />

            </button>

            {/* Dropdown Options */}
            {isOpen && (
                <div
                    id="product-sort-options"
                    className="
                        absolute right-0 z-30 mt-2 w-[240px]
                        rounded-xl border border-gray-100
                        bg-white p-1.5 shadow-xl
                        shadow-gray-900/10
                    "
                >

                    <p className="px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                        Sort products
                    </p>

                    {sortOptions.map((option) => {

                        const Icon = option.icon;
                        const isSelected = sort === option.value;

                        return (
                            <button
                                type="button"
                                key={option.value}
                                aria-pressed={isSelected}
                                onClick={() => {
                                    onSortChange(option.value);
                                    setIsOpen(false);
                                }}
                                className={`
                                    flex w-full items-center gap-3
                                    rounded-lg px-3 py-3
                                    text-left text-xs font-medium
                                    transition-colors
                                    ${
                                        isSelected
                                            ? "bg-blue-50 text-blue-600"
                                            : "text-gray-600 hover:bg-gray-50"
                                    }
                                `}
                            >

                                <Icon size={16} />

                                <span className="flex-1">
                                    {option.label}
                                </span>

                                {isSelected && <Check size={15} />}

                            </button>
                        );
                    })}

                </div>
            )}

        </div>
    );
};

export default ProductSort;