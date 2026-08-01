const PricingHighlights = () => {
  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-2">

      {/* Price Drop */}
      <div
        className="
          h-[145px]
          rounded-2xl
          border border-blue-100
          bg-white
          p-5
          shadow-sm
        "
      >
        <p className="text-sm font-semibold text-blue-600">
          ↓ Price Drop Alert
        </p>

        <div className="mt-5">
          <p className="text-sm font-medium text-gray-700">
            Price drop alerts
          </p>

          <p className="mt-1 text-xs text-gray-400">
            Your latest price drops will appear here.
          </p>
        </div>
      </div>

      {/* Smart Deals */}
      <div
        className="
          h-[145px]
          rounded-2xl
          border border-blue-100
          bg-white
          p-5
          shadow-sm
        "
      >
        <p className="text-sm font-semibold text-blue-600">
          ⚡ Smart Deals
        </p>

        <div className="mt-5">
          <p className="text-sm font-medium text-gray-700">
            Personalized deals
          </p>

          <p className="mt-1 text-xs text-gray-400">
            Smart deals based on dynamic pricing.
          </p>
        </div>
      </div>

    </section>
  );
};

export default PricingHighlights;



// const PricingHighlights = () => {
//   return (
//     <section className="grid grid-cols-1 gap-4 md:grid-cols-2">

//       {/* Price Drop */}
//       <div
//         className="
//           min-h-[150px]
//           rounded-2xl
//           border-2 border-dashed border-blue-200
//           bg-blue-50/20
//           p-5
//         "
//       >
//         <p className="text-sm font-semibold text-blue-600">
//           ↓ Price Drop Alert
//         </p>

//         <div className="flex h-[90px] items-center justify-center">
//           <span className="text-xs text-gray-400">
//             Price drop data will appear here
//           </span>
//         </div>
//       </div>

//       {/* Smart Deals */}
//       <div
//         className="
//           min-h-[150px]
//           rounded-2xl
//           border-2 border-dashed border-blue-200
//           bg-blue-50/20
//           p-5
//         "
//       >
//         <p className="text-sm font-semibold text-blue-600">
//           ⚡ Smart Deals
//         </p>

//         <div className="flex h-[90px] items-center justify-center">
//           <span className="text-xs text-gray-400">
//             Smart deals will appear here
//           </span>
//         </div>
//       </div>

//     </section>
//   );
// };

// export default PricingHighlights;