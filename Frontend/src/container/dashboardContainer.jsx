import { useState } from "react";
import Sidebar from "../layouts/Sidebar";
import Navbar from "../layouts/Navbar";
import MobileMenuButton from "../components/dashboard/MobileMenu";
import OrderOverview from "../components/dashboard/OrderOverview";
import PricingHighlights from "../components/dashboard/PricingHighlights";
import CategorySection from "../components/dashboard/CategorySection";
import TrendingProducts from "../components/dashboard/TrendingProducts";
import SearchBar from "../components/SearchBar";

const DashboardContainer = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Mobile Menu */}
      <MobileMenuButton
        onClick={() => setIsSidebarOpen(true)}
      />

      {/* Main Area */}
      <div className="lg:ml-[260px]">

        {/* Navbar */}
        <Navbar
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        {/* Dashboard Content */}
        <main className="p-4 sm:p-6 lg:p-8">

          <div className="flex items-start gap-6">

            {/* Main Dashboard */}
            <section className="min-w-0 flex-1 space-y-6">

              {/* Welcome */}
              <section>
                <h1 className="text-2xl font-bold text-gray-900">
                  Welcome back 👋
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                  Discover smarter prices and great products.
                </p>
              </section> 

              {/* Price Drop + Smart Deals */}
              <PricingHighlights />

              {/* Categories */}
              <CategorySection />

              <TrendingProducts />

            </section>

            {/* Right Side Order Overview */}
            <OrderOverview />

          </div>

        </main>

      </div>
    </div>
  );
};

export default DashboardContainer;



// import { useState } from "react";
// import Sidebar from "../layouts/Sidebar";
// import Navbar from "../layouts/Navbar";
// import MobileMenuButton from "../components/dashboard/MobileMenu";
// import OrderOverview from "../components/dashboard/OrderOverview";
// import PricingHighlights from "../components/dashboard/PricingHighlights";
// import CategorySection from "../components/dashboard/CategorySection";

// const DashboardContainer = () => {
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <Sidebar
//         isOpen={isSidebarOpen}
//         onClose={() => setIsSidebarOpen(false)}
//       />

//       <MobileMenuButton
//         onClick={() => setIsSidebarOpen(true)}
//       />

//        <div className="lg:ml-[260px]">

//         <Navbar
//           onMenuClick={() => setIsSidebarOpen(true)}
//         />

//         <div className="space-y-2">

//            {/* Welcome */}
//                <section>
//                    <h1 className="text-2xl font-bold text-gray-900">
//                         Welcome back 👋
//                    </h1>

//                    <p className="mt-1 text-sm text-gray-500">
//                          Discover smarter prices and great products.
//                    </p>
//                </section>

//                {/* Reserved Pricing Section */}
//                  <PricingHighlights />

//                {/* Categories */}
//                  <CategorySection />

//          </div>

//         <OrderOverview />

//       </div>
//     </div>
//   );
// };

// export default DashboardContainer;