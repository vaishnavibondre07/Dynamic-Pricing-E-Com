import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Star, ChevronRight, ShoppingCart, Heart, Plus, Minus, Truck, ShieldCheck, RotateCcw, MessageSquare, Check } from "lucide-react";
import Sidebar from "../layouts/Sidebar";
import Navbar from "../layouts/Navbar";
import MobileMenuButton from "../components/dashboard/MobileMenu";
import ProductImageGallery from "../components/products/productImageGallary";
import { useGetProductByIdQuery } from "../features/productApi";
import { useGetProductReviewsQuery } from "../features/reviewApi";
import { addToCart } from "../features/cartSlice";

const formatPrice = (price) =>
  Number(price).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const StarRating = ({ rating = 0, size = 14 }) => (
  <div className="flex items-center gap-0.5">
    {[1, 2, 3, 4, 5].map((star) => (
      <Star key={star} size={size}
        className={star <= Math.round(rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"} />
    ))}
  </div>
);

const ProductDetails = ({ product }) => {
  const dispatch = useDispatch();
  const [quantity, setQuantity] = useState(1);
  const [reviewPage, setReviewPage] = useState(1);

  const cartQuantity = useSelector((state) =>
    state.cart.items.find((item) => item.product._id === product._id)?.quantity ?? 0
  );

  const stock = Math.max(0, Math.floor(Number(product.stock) || 0));
  const remainingStock = Math.max(0, stock - cartQuantity);
  const selectedQuantity = Math.min(quantity, remainingStock);
  const hasDiscount = Number(product.basePrice) > Number(product.currentPrice);
  const discount = hasDiscount
    ? Math.round((1 - product.currentPrice / product.basePrice) * 100) : 0;

  const { currentData: reviewData, isFetching, isError, refetch } =
    useGetProductReviewsQuery({ productId: product._id, page: reviewPage, limit: 3 });

  const reviews = reviewData?.reviews ?? [];
  const totalReviews = reviewData?.totalReviews ?? 0;
  const totalPages = reviewData?.totalPages ?? 0;
  const rating = Number(reviewData?.averageRating ?? product.averageRating ?? 0);

  const handleAddToCart = () => {
    if (selectedQuantity < 1) return;
    dispatch(addToCart({ product, quantity: selectedQuantity }));
    setQuantity(1);
  };

  const services = [
    { icon: Truck, title: "Shipping", text: product.shippingInformation },
    { icon: ShieldCheck, title: "Warranty", text: product.warrantyInformation },
    { icon: RotateCcw, title: "Returns", text: product.returnPolicy },
  ].filter((service) => service.text);

  return (
    <div className="space-y-4">
      {/* Product Information */}
      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="grid gap-6 p-4 sm:p-5 md:grid-cols-[42%_1fr]">
          <ProductImageGallery images={product.images} title={product.title} />

          <div className="flex min-w-0 flex-col justify-center">
            <p className="text-xs font-medium capitalize text-blue-600">
              {product.category} {product.brand && `· ${product.brand}`}
            </p>
            <h1 className="mt-1.5 text-2xl font-bold text-gray-900">{product.title}</h1>

            <div className="mt-2 flex flex-wrap items-center gap-2">
              <StarRating rating={rating} />
              <span className="text-sm font-medium text-gray-700">{rating.toFixed(1)}</span>
              <button onClick={() => document.getElementById("reviews")?.scrollIntoView({ behavior: "smooth" })}
                className="text-xs text-blue-600 hover:underline">
                ({totalReviews} reviews)
              </button>
            </div>

            {/* Price */}
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="text-2xl font-bold text-gray-900">
                ₹{formatPrice(product.currentPrice)}
              </span>
              {hasDiscount && (
                <>
                  <span className="text-sm text-gray-400 line-through">₹{formatPrice(product.basePrice)}</span>
                  <span className="rounded-md bg-green-50 px-2 py-1 text-xs font-semibold text-green-600">
                    {discount}% OFF
                  </span>
                </>
              )}
            </div>

            <p className={`mt-2 text-xs font-medium ${stock > 0 ? "text-green-600" : "text-red-600"}`}>
              {stock > 0 ? `● In Stock · ${stock} available` : "● Out of Stock"}
            </p>

            {/* Existing Cart Quantity */}
            {cartQuantity > 0 && (
              <div className="mt-3 flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-xs font-medium text-blue-600">
                <Check size={15} />
                {cartQuantity} {cartQuantity === 1 ? "item" : "items"} already in your cart
                <Link to="/dashboard/cart" className="ml-auto hover:underline">View Cart</Link>
              </div>
            )}

            {/* Quantity and Total */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
              <div>
                <p className="mb-2 text-xs font-medium text-gray-600">Quantity</p>
                <div className="flex items-center rounded-lg border border-gray-200">
                  <button type="button" aria-label="Decrease quantity"
                    disabled={selectedQuantity <= 1}
                    onClick={() => setQuantity(selectedQuantity - 1)}
                    className="flex h-8 w-8 items-center justify-center hover:bg-gray-50 disabled:opacity-40">
                    <Minus size={15} />
                  </button>
                  <span className="min-w-9 text-center text-sm font-medium">{selectedQuantity}</span>
                  <button type="button" aria-label="Increase quantity"
                    disabled={selectedQuantity >= remainingStock}
                    onClick={() => setQuantity(selectedQuantity + 1)}
                    className="flex h-8 w-8 items-center justify-center hover:bg-gray-50 disabled:opacity-40">
                    <Plus size={15} />
                  </button>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500">Total</p>
                <p className="mt-1 font-bold text-gray-900">
                  ₹{formatPrice(product.currentPrice * selectedQuantity)}
                </p>
              </div>
            </div>

            {/* Purchase Buttons */}
            <div className="mt-4 flex gap-3">
              <button type="button" onClick={handleAddToCart}
                disabled={remainingStock <= 0}
                className="flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400">
                <ShoppingCart size={18} />
                {stock <= 0 ? "Out of Stock" : remainingStock <= 0 ? "Stock Limit Reached" : "Add to Cart"}
              </button>
              <button type="button" aria-label="Add to wishlist"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:border-blue-200 hover:text-blue-600">
                <Heart size={19} />
              </button>
            </div>
          </div>
        </div>

        {/* Shipping, Warranty and Returns */}
        {services.length > 0 && (
          <div className="grid gap-3 border-y border-gray-100 bg-gray-50 px-5 py-3 sm:grid-cols-3">
            {services.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex items-start gap-3">
                <Icon size={20} className="shrink-0 text-blue-600" />
                <div>
                  <p className="text-xs font-semibold text-gray-800">{title}</p>
                  <p className="mt-1 text-xs text-gray-500">{text}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Description */}
        <div className="px-5 py-4">
          <h2 className="mb-2 text-sm font-semibold text-gray-900">Product Description</h2>
          <p className="text-sm leading-6 text-gray-600">{product.description}</p>
        </div>
      </section>

      {/* Customer Reviews */}
      <section id="reviews" className="scroll-mt-24 rounded-xl border border-gray-200 bg-white p-4 sm:p-5">
        <h2 className="mb-4 font-semibold text-gray-900">Customer Reviews ({totalReviews})</h2>

        {isFetching && !reviewData ? (
          <p className="py-6 text-center text-sm text-gray-500">Loading reviews...</p>
        ) : isError ? (
          <div className="py-6 text-center">
            <p className="text-sm text-red-500">Unable to load reviews.</p>
            <button onClick={refetch} className="mt-2 text-sm text-blue-600">Try Again</button>
          </div>
        ) : totalReviews === 0 ? (
          <div className="flex flex-col items-center py-8 text-gray-400">
            <MessageSquare size={28} />
            <p className="mt-2 text-sm">No reviews yet.</p>
          </div>
        ) : (
          <div className="grid gap-5 lg:grid-cols-[220px_1fr]">
            {/* Rating Summary */}
            <div className="self-start rounded-lg bg-gray-50 p-4">
              <p className="text-3xl font-bold text-gray-900">{rating.toFixed(1)}</p>
              <div className="mt-2"><StarRating rating={rating} size={17} /></div>
              <p className="mt-1 text-xs text-gray-500">Based on {totalReviews} reviews</p>
              <div className="mt-4 space-y-2">
                {(reviewData?.ratingDistribution ?? []).map((row) => (
                  <div key={row.rating} className="flex items-center gap-2 text-xs text-gray-600">
                    <span>{row.rating}</span>
                    <Star size={11} className="fill-yellow-400 text-yellow-400" />
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-gray-200">
                      <div className="h-full rounded-full bg-yellow-400" style={{ width: `${row.percentage}%` }} />
                    </div>
                    <span className="w-7 text-right">{row.count}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Review List */}
            <div className="min-w-0">
              <div className="divide-y divide-gray-100">
                {reviews.map((review) => {
                  const name = review.user?.fullName || review.user?.name || "Customer";
                  const image = review.user?.profileImage?.url || review.user?.profileImage;
                  return (
                    <div key={review._id} className="py-3">
                      <div className="flex items-center gap-3">
                        {typeof image === "string" && image ? (
                          <img src={image} alt={name} className="h-8 w-8 rounded-full object-cover" />
                        ) : (
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-sm font-semibold text-blue-600">
                            {name.charAt(0).toUpperCase()}
                          </div>
                        )}
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-800">{name}</p>
                          <StarRating rating={review.rating} size={12} />
                        </div>
                        <span className="text-xs text-gray-400">
                          {new Date(review.createdAt).toLocaleDateString("en-IN")}
                        </span>
                      </div>
                      <p className="mt-2 break-words text-sm leading-5 text-gray-600">{review.comment}</p>
                    </div>
                  );
                })}
              </div>

              {/* Review Pagination */}
              {(totalPages > 1 || reviewPage > 1) && (
                <div className="mt-4 flex items-center justify-end gap-3 text-xs">
                  <button disabled={reviewPage <= 1 || isFetching}
                    onClick={() => setReviewPage((page) => page - 1)}
                    className="rounded-md border border-gray-200 px-3 py-1.5 disabled:opacity-40">
                    Previous
                  </button>
                  <span className="text-gray-500">{reviewPage} / {totalPages}</span>
                  <button disabled={reviewPage >= totalPages || isFetching}
                    onClick={() => setReviewPage((page) => page + 1)}
                    className="rounded-md border border-gray-200 px-3 py-1.5 disabled:opacity-40">
                    Next
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

const ProductDetailsContainer = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { id } = useParams();
  const { currentData: data, isFetching, isError, refetch } =
    useGetProductByIdQuery(id, { skip: !id });

  const product = data?.product ?? data?.data?.product ?? data?.data ?? data;

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <MobileMenuButton onClick={() => setIsSidebarOpen(true)} />

      <div className="lg:ml-[260px]">
        <Navbar onMenuClick={() => setIsSidebarOpen(true)} />
        <main className="mx-auto max-w-[1200px] p-3 sm:p-5">
          <div className="mb-4 flex flex-wrap items-center gap-2 text-xs text-gray-500">
            <Link to="/dashboard" className="hover:text-blue-600">Dashboard</Link>
            <ChevronRight size={13} />
            <Link to="/dashboard/products" className="hover:text-blue-600">Products</Link>
            <ChevronRight size={13} />
            <span className="text-gray-800">{product?.title || "Product Details"}</span>
          </div>

          {isFetching && !product ? (
            <div className="grid animate-pulse gap-5 rounded-xl bg-white p-5 md:grid-cols-2">
              <div className="h-[280px] rounded-xl bg-gray-100" />
              <div className="space-y-4">
                {[1, 2, 3, 4].map((item) => (
                  <div key={item} className="h-8 rounded bg-gray-100" />
                ))}
              </div>
            </div>
          ) : isError ? (
            <div className="rounded-xl bg-white p-10 text-center">
              <p className="text-sm text-red-500">Unable to load product.</p>
              <button onClick={refetch} className="mt-3 text-sm text-blue-600">Try Again</button>
            </div>
          ) : product?._id ? (
            <ProductDetails key={product._id} product={product} />
          ) : (
            <p className="py-10 text-center text-sm text-gray-500">Product not found.</p>
          )}
        </main>
      </div>
    </div>
  );
};

export default ProductDetailsContainer;