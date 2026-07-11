import React from "react";
import loginImg from "../../assets/loginImg.webp";

const LoginLeftPanel = () => {

    return (
          <section className="hidden md:flex flex-col justify-center gap-8 bg-gradient-to-br from-[#f9fbff] to-[#e5efff] p-8">
        
                <h3 className="text-lg font-bold text-gray-900">
                        <span className="text-2xl">🛍️</span>
                        Smart<span className="text-blue-600">Shop</span>
                </h3>
        
                <div>
        
                    <h1 className="text-3xl font-extrabold leading-tight text-gray-900">
                        Shop Smarter.
                    </h1>
        
                    <h1 className="text-3xl font-extrabold leading-tight text-blue-600">
                        Save More.
                    </h1>
        
                    <p className="mt-3 max-w-xs text-sm leading-relaxed text-gray-500">
                        Find the best prices on your favorite products.
                    </p>
                    </div>
        
                    <div className="relative flex justify-center">
                        <div className="absolute h-64 w-64 rounded-full bg-blue-200/30 blur-3xl"></div>
        
                            <img
                                src={loginImg}
                                alt="SmartShop dynamic pricing preview"
                                width={420}
                                height={320}
                                loading="eager"
                                fetchPriority="high"
                                decoding="async"
                                className="relative w-60 lg:w-72 xl:w-80 h-auto object-contain"
                            />
                    </div>
        
            </section>
    );
}

export default React.memo(LoginLeftPanel);