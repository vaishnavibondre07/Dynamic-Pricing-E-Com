import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";

const initialFilters = {
    category: "",
    brand: "",
    minPrice: "",
    maxPrice: "",
};

const ProductFilters = ({ onApply }) => {

    const [filters, setFilters] = useState(initialFilters);
    const [error, setError] = useState("");

    // Handle input changes
    const handleChange = (e) => {

        const { name, value } = e.target;

        setFilters((prev) => ({
            ...prev,
            [name]: value,
        }));

        setError("");
    };

    // Apply filters
    const handleApply = (e) => {

        e.preventDefault();

        if (
            filters.minPrice !== "" &&
            filters.maxPrice !== "" &&
            Number(filters.minPrice) > Number(filters.maxPrice)
        ) {
            setError("Minimum price cannot exceed maximum price.");
            return;
        }

        onApply({
            ...filters,
            category: filters.category.trim(),
            brand: filters.brand.trim(),
        });
    };

    // Reset filters
    const handleReset = () => {

        setFilters(initialFilters);
        setError("");
        onApply(initialFilters);
    };

    return (
        <form
            onSubmit={handleApply}
            className="mb-6 rounded-2xl border border-gray-100 bg-white p-5"
        >

            {/* Heading */}
            <div className="mb-4 flex items-center gap-2">

                <SlidersHorizontal size={18} className="text-blue-600" />

                <h2 className="text-sm font-semibold text-gray-800">
                    Filter Products
                </h2>

            </div>

            {/* Filter Inputs */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

                {/* Category */}
                <div>

                    <label className="mb-1.5 block text-xs font-medium text-gray-600">
                        Category
                    </label>

                    <input
                        type="text"
                        name="category"
                        value={filters.category}
                        onChange={handleChange}
                        placeholder="e.g. smartphones"
                        className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                    />

                </div>

                {/* Brand */}
                <div>

                    <label className="mb-1.5 block text-xs font-medium text-gray-600">
                        Brand
                    </label>

                    <input
                        type="text"
                        name="brand"
                        value={filters.brand}
                        onChange={handleChange}
                        placeholder="e.g. Samsung"
                        className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                    />

                </div>

                {/* Minimum Price */}
                <div>

                    <label className="mb-1.5 block text-xs font-medium text-gray-600">
                        Minimum Price
                    </label>

                    <input
                        type="number"
                        name="minPrice"
                        min="0"
                        step="any"
                        value={filters.minPrice}
                        onChange={handleChange}
                        placeholder="Min price"
                        className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                    />

                </div>

                {/* Maximum Price */}
                <div>

                    <label className="mb-1.5 block text-xs font-medium text-gray-600">
                        Maximum Price
                    </label>

                    <input
                        type="number"
                        name="maxPrice"
                        min="0"
                        step="any"
                        value={filters.maxPrice}
                        onChange={handleChange}
                        placeholder="Max price"
                        className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                    />

                </div>

            </div>

            {/* Validation Error */}
            {error && (
                <p className="mt-3 text-xs text-red-500">
                    {error}
                </p>
            )}

            {/* Filter Buttons */}
            <div className="mt-5 flex items-center justify-end gap-3">

                <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50"
                >
                    Reset
                </button>

                <button
                    type="submit"
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                >
                    Apply Filters
                </button>

            </div>

        </form>
    );
};

export default ProductFilters;