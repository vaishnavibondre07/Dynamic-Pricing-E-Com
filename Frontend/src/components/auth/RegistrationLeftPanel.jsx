import React from "react";
import signup from "../../assets/signup.png";

const RegisterLeftPanel = () => {
    return (
        <section className="hidden md:flex flex-col justify-center gap-4 bg-gradient-to-br from-[#f9fbff] to-[#e5efff] p-8">

            {/* Logo */}
            <h3 className="text-xl font-bold text-gray-900">
                <span className="text-2xl">🛍️</span>
                Smart<span className="text-blue-600">Shop</span>
            </h3>


            {/* Heading */}
            <div>

                <h1 className="text-2xl font-extrabold leading-tight text-gray-900">
                    Create Account.
                </h1>

                <h1 className="text-2xl font-extrabold leading-tight text-blue-600">
                    Shop Smarter.
                </h1>

                <p className="mt-3 max-w-xs text-sm leading-relaxed text-gray-500">
                    Join SmartShop and discover amazing products with intelligent pricing.
                </p>

            </div>


            {/* Illustration */}
            <div className="relative flex justify-center">

                <div className="absolute h-64 w-64 rounded-full bg-blue-200/30 blur-3xl"></div>

                <img
                    src={signup}
                    alt="SmartShop signup illustration"
                    width={100}
                    height={150}
                    loading="lazy"
                    decoding="async"
                    className="relative w-60 lg:w-72 xl:w-80 h-auto object-contain select-none"
                    draggable={false}
                />

            </div>

        </section>
    );
};

export default React.memo(RegisterLeftPanel);


// import React from "react";
// import signup from "../../assets/signup.png";

// const RegisterLeftPanel = () => {
//     return (
//         <div className="hidden md:flex flex-col justify-center gap-8 bg-gradient-to-br from-[#f9fbff] to-[#e5efff] p-8">

//             {/* Decorative Background Blur */}
//             <div className="absolute-top-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
//             <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-white/10 blur-3xl" />

//             {/* Content */}
//             <div className="relative z-10">
//                 {/* Logo */}
//                 <h3 className="text-lg font-bold text-gray-900">
//                         <span className="text-2xl">🛍️</span>
//                         Smart<span className="text-blue-600">Shop</span>
//                 </h3>

//                 {/* Heading */}
//                 <div className="mt-14">
//                     <h1 className="text-5xl font-bold leading-tight">
//                         Smart shopping,
//                         <br />
//                         <span className="text-violet-200">
//                             smarter prices.
//                         </span>
//                     </h1>

//                     <p className="mt-6 max-w-md text-lg leading-8 text-indigo-100">
//                         Create your account and discover amazing products with
//                         intelligent pricing tailored just for you.
//                     </p>
//                 </div>
//             </div>

//             {/* Illustration */}
//             <div className="relative z-10 mt-10 flex items-end justify-center">
//                 <img
//                     src={signup}
//                     alt="Shopping Illustration"
//                     loading="lazy"
//                     className="max-h-[480px] w-full object-contain select-none"
//                     draggable={false}
//                 />
//             </div>
//         </div>
//     );
// };

// export default React.memo(RegisterLeftPanel);