import { Smartphone, Shirt, Sparkles, Home, Dumbbell, ShoppingBasket,} from "lucide-react";

const categories = [
  {
    name: "Electronics",
    icon: Smartphone,
  },
  {
    name: "Fashion",
    icon: Shirt,
  },
  {
    name: "Beauty",
    icon: Sparkles,
  },
  {
    name: "Home",
    icon: Home,
  },
  {
    name: "Sports",
    icon: Dumbbell,
  },
  {
    name: "Grocery",
    icon: ShoppingBasket,
  },
];

const CategorySection = () => {
  return (
    <section>

      {/* Heading */}
      <div className="mb-3 flex items-center justify-between">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-blue-500">
            Explore
          </p>

          <h2 className="mt-0.5 text-lg font-bold text-gray-900">
            Shop by Category
          </h2>
        </div>

        <button className="text-xs font-semibold text-blue-600 transition hover:text-blue-700">
          View all →
        </button>
      </div>

      {/* Categories */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">

        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <button
              key={category.name}
              className="
                flex h-[68px]
                items-center gap-2.5
                rounded-xl
                border border-gray-100
                bg-white
                px-3
                shadow-sm
                transition-all duration-200
                hover:-translate-y-0.5
                hover:border-blue-200
                hover:shadow-md
              "
            >

              {/* Icon */}
              <div
                className="
                  flex h-9 w-9 shrink-0
                  items-center justify-center
                  rounded-lg
                  bg-blue-50
                  text-blue-600
                "
              >
                <Icon size={18} strokeWidth={1.8} />
              </div>

              {/* Name */}
              <span className="text-xs font-semibold text-gray-700">
                {category.name}
              </span>

            </button>
          );
        })}

      </div>

    </section>
  );
};

export default CategorySection;



// import { Smartphone, Shirt, Sparkles, Home, Dumbbell, ShoppingBasket} from "lucide-react";

// const categories = [
//   {
//     name: "Electronics",
//     icon: Smartphone,
//   },
//   {
//     name: "Fashion",
//     icon: Shirt,
//   },
//   {
//     name: "Beauty",
//     icon: Sparkles,
//   },
//   {
//     name: "Home",
//     icon: Home,
//   },
//   {
//     name: "Sports",
//     icon: Dumbbell,
//   },
//   {
//     name: "Grocery",
//     icon: ShoppingBasket,
//   },
// ];

// const CategorySection = () => {
//   return (
//     <section>

//       {/* Heading */}
//       <div className="mb-2 flex items-center justify-between">
//         <div>
//           <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-500">
//             Explore
//           </p>

//           <h2 className="mt-1 text-xl font-bold text-gray-900">
//             Shop by Category
//           </h2>
//         </div>

//         <button className="text-sm font-semibold text-blue-600 hover:text-blue-700">
//           View all →
//         </button>
//       </div>

//       {/* Categories */}
//       <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">

//         {categories.map((category) => {
//           const Icon = category.icon;

//           return (
//             <button
//               key={category.name}
//               className="
//                 flex h-[95px]
//                 items-center gap-2
//                 rounded-2xl
//                 border border-gray-100
//                 bg-white
//                 px-2
//                 shadow-sm
//                 transition
//                 hover:-translate-y-0.5
//                 hover:border-blue-200
//                 hover:shadow-md
//               "
//             >

//               {/* Icon */}
//               <div
//                 className="
//                   flex h-7 w-7 shrink-0
//                   items-center justify-center
//                   rounded-xl
//                   bg-blue-50
//                   text-blue-600
//                 "
//               >
//                 <Icon size={21} strokeWidth={1.8} />
//               </div>

//               {/* Name */}
//               <span className="text-sm font-semibold text-gray-700">
//                 {category.name}
//               </span>

//             </button>
//           );
//         })}

//       </div>

//     </section>
//   );
// };

// export default CategorySection;


// const CategorySection = () => {
//   return (
//     <section>

//       <div className="mb-4 flex items-center justify-between">
//         <div>
//           <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-500">
//             Explore
//           </p>

//           <h2 className="mt-1 text-xl font-bold text-gray-900">
//             Shop by Category
//           </h2>
//         </div>

//         <button className="text-sm font-semibold text-blue-600 hover:text-blue-700">
//           View all →
//         </button>
//       </div>

//       <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">

//         {[
//           "Electronics",
//           "Fashion",
//           "Beauty",
//           "Home",
//           "Sports",
//           "Grocery",
//         ].map((category) => (
//           <div
//             key={category}
//             className="
//               flex min-h-[100px]
//               items-center justify-center
//               rounded-2xl
//               border border-gray-100
//               bg-white
//               p-4
//               text-center
//               shadow-sm
//               transition
//               hover:-translate-y-1
//               hover:border-blue-200
//               hover:shadow-md
//             "
//           >
//             <span className="text-sm font-semibold text-gray-700">
//               {category}
//             </span>
//           </div>
//         ))}

//       </div>

//     </section>
//   );
// };

// export default CategorySection;