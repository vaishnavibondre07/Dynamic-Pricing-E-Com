import { useState } from 'react';
import login from '../assets/login.png';

const LoginUser = () => {

    const [showPassword, setShowPassword] = useState(false);

    return (
        <main className="h-screen w-full flex items-center justify-center overflow-hidden bg-gray-100 p-4">

            <div className="grid w-full max-w-4xl grid-cols-1 md:grid-cols-2 overflow-hidden rounded-2xl bg-white shadow-xl shadow-gray-900/10">

                {/* Left promo panel */}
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
                                src={login}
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

                {/* Right form panel */}
                <section className="flex flex-col justify-center p-8 sm:p-10">

                    <div className="mb-8">

                        <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold tracking-wide text-blue-600 ring-1 ring-blue-100">
                            Welcome Back 👋
                       </span>

                       <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-gray-900">
                            Log in to
                            <span className="text-blue-600"> SmartShop</span>
                       </h2>

                        <p className="mt-3 max-w-sm text-sm leading-6 text-gray-500">
                             Access your account and continue shopping.
                        </p>

                    </div>

                    <form className="flex flex-col gap-3">

                        {/* Email field */}
                        <div className="group relative">
                            <svg
                                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 transition-colors duration-200 group-focus-within:text-blue-600"
                                viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                            >
                                <path d="M4 6l8 7 8-7M4 6v12h16V6" />
                            </svg>
                            <input
                                type="email"
                                placeholder="Email"
                                required
                                className="h-11 w-full rounded-lg border border-gray-200 bg-white pl-9 pr-4 text-sm text-gray-900 outline-none transition-all duration-200 placeholder:text-gray-400 hover:border-gray-300 focus:border-blue-600 focus:ring-4 focus:ring-blue-600/15"
                            />
                        </div>

                        {/* Password field */}
                        <div className="group relative">
                            <svg
                                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 transition-colors duration-200 group-focus-within:text-blue-600"
                                viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                            >
                                <rect x="5" y="11" width="14" height="9" rx="2" />
                                <path d="M8 11V8a4 4 0 018 0v3" />
                            </svg>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Password"
                                required
                                className="h-11 w-full rounded-lg border border-gray-200 bg-white pl-9 pr-10 text-sm text-gray-900 outline-none transition-all duration-200 placeholder:text-gray-400 hover:border-gray-300 focus:border-blue-600 focus:ring-4 focus:ring-blue-600/15"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword((prev) => !prev)}
                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition-colors duration-200 hover:text-gray-600"
                            >
                                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" />
                                    <circle cx="12" cy="12" r="3" />
                                </svg>
                            </button>
                        </div>

                        <button
                            type="submit"
                            className="mt-1 h-11 w-full rounded-lg bg-blue-600 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md active:translate-y-0 active:scale-[0.98] active:bg-blue-800"
                        >
                            Log In
                        </button>
                    </form>

                    <div className="my-5 flex items-center gap-3">
                        <div className="h-px flex-1 bg-gray-200"></div>
                        <span className="text-xs font-medium text-gray-400">
                            OR
                        </span>
                        <div className="h-px flex-1 bg-gray-200"></div>
                        </div>
                            <div className="flex flex-col gap-3">
                                <button
                                    type="button"
                                    className="flex h-11 items-center justify-center gap-3 rounded-lg border border-gray-200 bg-white text-sm font-medium text-gray-800 transition hover:bg-gray-50"
                                >
                                  <img
                                    src="https://www.svgrepo.com/show/475656/google-color.svg"
                                    alt="Google"
                                    className="h-5 w-5"
                                  />
                                    Continue with Google
                                </button>
                            </div>

                            <p className="mt-4 text-center text-sm text-gray-500">
                                Don't have an account?{' '}
                                <span className="cursor-pointer font-medium text-blue-600 transition-colors hover:text-blue-700 hover:underline">
                                     Signup
                                </span>
                            </p>

                </section>

            </div>

        </main>
    )
}

export default LoginUser;
