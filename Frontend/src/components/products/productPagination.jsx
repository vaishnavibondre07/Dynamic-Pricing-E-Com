import { ChevronLeft, ChevronRight } from "lucide-react";

const ProductPagination = ({ page, totalPages, setPage, isFetching }) => {

  if (!totalPages || totalPages <= 1) return null;

  return (
    <div className="mt-8 flex flex-wrap items-center justify-center gap-2">

      {/* Previous Button */}
      <button
        onClick={() => setPage(page - 1)}
        disabled={page === 1 || isFetching}
        className="flex h-9 items-center gap-1 rounded-lg border
        bg-white px-3 text-sm text-gray-600 transition
        hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronLeft size={16} />
        Previous
      </button>

      {/* Page Numbers */}
      {Array.from({ length: totalPages }, (_, index) => index + 1).map(
        (pageNumber) => (
          <button
            key={pageNumber}
            onClick={() => setPage(pageNumber)}
            disabled={isFetching}
            className={`h-9 w-9 rounded-lg text-sm font-semibold transition
              ${
                page === pageNumber
                  ? "bg-blue-600 text-white"
                  : "border bg-white text-gray-600 hover:bg-blue-50"
              }`}
          >
            {pageNumber}
          </button>
        )
      )}

      {/* Next Button */}
      <button
        onClick={() => setPage(page + 1)}
        disabled={page >= totalPages || isFetching}
        className="flex h-9 items-center gap-1 rounded-lg border
        bg-white px-3 text-sm text-gray-600 transition
        hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Next
        <ChevronRight size={16} />
      </button>

    </div>
  );
};

export default ProductPagination;