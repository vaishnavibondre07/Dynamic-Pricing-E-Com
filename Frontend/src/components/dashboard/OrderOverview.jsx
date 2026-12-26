import {
  CheckCircle2,
  Truck,
  Clock3,
  XCircle,
  ArrowRight,
  RefreshCw,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useGetOrdersQuery } from "../../features/orderApi";

const OrderOverview = () => {

  const {
    data,
    isLoading,
    isFetching,
    isError,
    error,
    isSuccess,
    refetch,
  } = useGetOrdersQuery();

  // Debug API response
  console.log("Orders API:", {
    data,
    isLoading,
    isFetching,
    isError,
    error,
    isSuccess,
  });

  console.log("Orders API Error:", JSON.stringify(error, null, 2));

  const orders = Array.isArray(data?.orders)
    ? data.orders
    : [];

  const delivered = orders.filter(
    (order) => order.status === "delivered"
  ).length;

  const shipped = orders.filter(
    (order) => order.status === "shipped"
  ).length;

  const processing = orders.filter(
    (order) => order.status === "processing"
  ).length;

  const cancelled = orders.filter(
    (order) => order.status === "cancelled"
  ).length;

  const orderStats = [
    {
      label: "Delivered",
      count: delivered,
      description: "Successfully delivered",
      icon: CheckCircle2,
    },
    {
      label: "Shipped",
      count: shipped,
      description: "On the way",
      icon: Truck,
    },
    {
      label: "Processing",
      count: processing,
      description: "Being prepared",
      icon: Clock3,
    },
    {
      label: "Cancelled",
      count: cancelled,
      description: "Order cancelled",
      icon: XCircle,
    },
  ];

  const totalOrders = orders.length;

  return (
    <aside className="hidden w-[260px] shrink-0 xl:block">

      <div className="sticky top-[92px] rounded-2xl border border-gray-100 border-t-4 border-t-blue-600 bg-white p-5 shadow-sm">

        {/* Header */}
        <div className="mb-5">

          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-blue-500">
            Orders
          </p>

          <div className="mt-1 flex items-end justify-between">

            <h2 className="text-lg font-bold text-gray-900">
              Order Overview
            </h2>

            <span className="text-sm font-semibold text-blue-600">
              {isLoading || isError ? "—" : totalOrders}
            </span>

          </div>

          <p className="mt-1 text-xs text-gray-400">
            Your current order status
          </p>

        </div>

        {/* Loading State */}
        {isLoading ? (

          <div className="space-y-3">

            {[1, 2, 3, 4].map((item) => (

              <div
                key={item}
                className="h-14 animate-pulse rounded-xl bg-gray-100"
              />

            ))}

          </div>

        ) : isError ? (

          /* Error State */
          <div className="rounded-xl bg-red-50 p-4 text-center">

            <p className="text-sm font-semibold text-red-600">
              Unable to load orders
            </p>

            <p className="mt-1 text-xs text-gray-500">
              {error?.data?.message ||
                "Something went wrong. Please try again."}
            </p>

            <button
              onClick={refetch}
              disabled={isFetching}
              className="mx-auto mt-3 flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-xs font-semibold text-blue-600 hover:bg-blue-50 disabled:opacity-50"
            >

              <RefreshCw
                size={14}
                className={isFetching ? "animate-spin" : ""}
              />

              {isFetching ? "Retrying..." : "Try again"}

            </button>

          </div>

        ) : (

          /* Order Status */
          <div className="space-y-2">

            {orderStats.map((item) => {

              const Icon = item.icon;

              return (

                <div
                  key={item.label}
                  className="
                    flex items-center gap-3
                    rounded-xl p-3
                    transition
                    hover:bg-blue-50
                  "
                >

                  <div
                    className="
                      flex h-9 w-9 shrink-0
                      items-center justify-center
                      rounded-lg
                      bg-blue-50
                      text-blue-600
                    "
                  >

                    <Icon size={18} />

                  </div>

                  <div className="min-w-0 flex-1">

                    <p className="text-sm font-semibold text-gray-800">
                      {item.label}
                    </p>

                    <p className="truncate text-[11px] text-gray-400">
                      {item.description}
                    </p>

                  </div>

                  <span className="text-sm font-bold text-gray-700">
                    {item.count}
                  </span>

                </div>

              );

            })}

          </div>

        )}

        {/* All Orders */}
        <Link
          to="/orders"
          className="
            mt-4 flex items-center justify-between
            rounded-xl bg-blue-50 px-3.5 py-3
            text-xs font-semibold text-blue-600
            transition hover:bg-blue-100
          "
        >

          <span>View all orders</span>

          <ArrowRight size={15} />

        </Link>

      </div>

    </aside>
  );
};

export default OrderOverview;

// import {
//   CheckCircle2,
//   Truck,
//   Clock3,
//   XCircle,
//   ArrowRight,
// } from "lucide-react";
// import { Link } from "react-router-dom";
// import { useGetOrdersQuery } from "../../features/orderApi";

// const OrderOverview = () => {
//   const { data, isLoading } = useGetOrdersQuery();

//   const orders = data?.orders || [];

//   const delivered = orders.filter(
//     (order) => order.status === "delivered"
//   ).length;

//   const shipped = orders.filter(
//     (order) => order.status === "shipped"
//   ).length;

//   const processing = orders.filter(
//     (order) => order.status === "processing"
//   ).length;

//   const cancelled = orders.filter(
//     (order) => order.status === "cancelled"
//   ).length;

//   const orderStats = [
//     {
//       label: "Delivered",
//       count: delivered,
//       description: "Successfully delivered",
//       icon: CheckCircle2,
//     },
//     {
//       label: "Shipped",
//       count: shipped,
//       description: "On the way",
//       icon: Truck,
//     },
//     {
//       label: "Processing",
//       count: processing,
//       description: "Being prepared",
//       icon: Clock3,
//     },
//     {
//       label: "Cancelled",
//       count: cancelled,
//       description: "Order cancelled",
//       icon: XCircle,
//     },
//   ];

//   const totalOrders = orders.length;

//   if (isLoading) {
//     return (
//       <aside className="hidden w-[260px] shrink-0 xl:block">
//         <div className="sticky top-[92px] rounded-2xl border border-gray-100 bg-white p-5">
//           <div className="h-5 w-32 animate-pulse rounded bg-gray-100" />

//           <div className="mt-5 space-y-3">
//             {[1, 2, 3, 4].map((item) => (
//               <div
//                 key={item}
//                 className="h-14 animate-pulse rounded-xl bg-gray-100"
//               />
//             ))}
//           </div>
//         </div>
//       </aside>
//     );
//   }

//   return (
//     <aside className="hidden w-[260px] shrink-0 xl:block">
//       <div className="sticky top-[92px] rounded-2xl border border-gray-100 bg-white p-5 shadow-sm border-t-4 border-blue-600">

//         {/* Header */}
//         <div className="mb-5">
//           <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-blue-500">
//             Orders
//           </p>

//           <div className="mt-1 flex items-end justify-between">
//             <h2 className="text-lg font-bold text-gray-900">
//               Order Overview
//             </h2>

//             <span className="text-sm font-semibold text-blue-600">
//               {totalOrders}
//             </span>
//           </div>

//           <p className="mt-1 text-xs text-gray-400">
//             Your current order status
//           </p>
//         </div>

//         {/* Status */}
//         <div className="space-y-2">
//           {orderStats.map((item) => {
//             const Icon = item.icon;

//             return (
//               <div
//                 key={item.label}
//                 className="
//                   flex items-center gap-3
//                   rounded-xl p-3
//                   transition
//                   hover:bg-blue-50
//                 "
//               >
//                 <div
//                   className="
//                     flex h-9 w-9 shrink-0
//                     items-center justify-center
//                     rounded-lg
//                     bg-blue-50
//                     text-blue-600
//                   "
//                 >
//                   <Icon size={18} />
//                 </div>

//                 <div className="min-w-0 flex-1">
//                   <p className="text-sm font-semibold text-gray-800">
//                     {item.label}
//                   </p>

//                   <p className="truncate text-[11px] text-gray-400">
//                     {item.description}
//                   </p>
//                 </div>

//                 <span className="text-sm font-bold text-gray-700">
//                   {item.count}
//                 </span>
//               </div>
//             );
//           })}
//         </div>

//         {/* All Orders */}
//         <Link
//           to="/orders"
//           className="
//             mt-4 flex items-center justify-between
//             rounded-xl bg-blue-50 px-3.5 py-3
//             text-xs font-semibold text-blue-600
//             transition hover:bg-blue-100
//           "
//         >
//           <span>View all orders</span>
//           <ArrowRight size={15} />
//         </Link>

//       </div>
//     </aside>
//   );
// };

// export default OrderOverview;