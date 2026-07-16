import React, { useState } from "react";
import MessageBox from "../MessageBox";
import Google from "../../assets/Google.svg";
import { Link } from "react-router-dom";
import {
  validateEmail,
  validatePassword,
} from "../../validation/validations";
import { GoogleLogin } from "@react-oauth/google";

const LoginForm = ({ onLogin, onGoogleLogin, loading, alert, onCloseAlert }) => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (error) {
      setError("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateEmail(formData.email)) {
      setError("Enter a valid email address.");
      return;
    }

    if (!validatePassword(formData.password)) {
      setError(
        "Password must contain 8+ characters, uppercase, lowercase, number and special character."
      );
      return;
    }

    setError("");

    onLogin(formData);
  };

  return (
    <section className="flex flex-col justify-center p-8 sm:p-10">
      <div className="mb-2 flex justify-center md:hidden">
        <h1 className="text-2xl font-bold text-gray-900">
          🛍️ Smart<span className="text-blue-600">Shop</span>
        </h1>
      </div>

      <div className="mb-4">
        <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold tracking-wide text-blue-600 ring-1 ring-blue-100">
          Welcome Back 👋
        </span>

        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900">
          Log in to
          <span className="text-blue-600"> SmartShop</span>
        </h2>

        <p className="mt-1 max-w-sm text-sm leading-6 text-gray-500">
          Access your account and continue shopping.
        </p>
      </div>

      <MessageBox
        type={alert.type}
        message={alert.message}
        onClose={onCloseAlert}
      />

      {error && (
        <MessageBox
          type="error"
          message={error}
          onClose={() => setError("")}
        />
      )}

      <form
        className="flex flex-col gap-3"
        onSubmit={handleSubmit}
      >
        {/* Email */}
        <div className="group relative">
          <svg
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 transition-colors group-focus-within:text-blue-600"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M4 6l8 7 8-7M4 6v12h16V6" />
          </svg>

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleInputChange}
            required
            className="h-11 w-full rounded-lg border border-gray-200 bg-white pl-9 pr-4 text-sm outline-none transition hover:border-gray-300 focus:border-blue-600 focus:ring-4 focus:ring-blue-600/15"
          />
        </div>

        {/* Password */}
        <div className="group relative">
          <svg
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 transition-colors group-focus-within:text-blue-600"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <rect x="5" y="11" width="14" height="9" rx="2" />
            <path d="M8 11V8a4 4 0 018 0v3" />
          </svg>

          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleInputChange}
            required
            className="h-11 w-full rounded-lg border border-gray-200 bg-white pl-9 pr-10 text-sm outline-none transition hover:border-gray-300 focus:border-blue-600 focus:ring-4 focus:ring-blue-600/15"
          />

          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </button>
        </div>

        {/* Forgot Password */}
        <div className="flex justify-end">
          <Link
            to="/forgot-password"
            className="text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline"
          >
            Forgot Password?
          </Link>
        </div>

        {/* Login */}
        <button
          type="submit"
          disabled={loading}
          className="mt-2 h-11 w-full rounded-lg bg-blue-600 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-blue-400"
        >
          {loading ? "Logging in..." : "Log In"}
        </button>
      </form>

      <div className="my-5 flex items-center gap-3">
        <div className="h-px flex-1 bg-gray-200" />
        <span className="text-xs font-medium text-gray-500">OR</span>
        <div className="h-px flex-1 bg-gray-200" />
      </div>

      <div className="flex justify-center">
         <div className=" max-w-xs">
            <GoogleLogin
                theme="outline"
                size="large"
                shape="rectangular"
                text="continue_with"
                onSuccess={(credentialResponse) =>
                onGoogleLogin(credentialResponse.credential)
               }
               onError={() => console.log("Google Login Failed")}
            />
          </div>
      </div>

      <p className="mt-6 text-center text-sm text-gray-500">
        Don't have an account?{" "}
        <Link
          to="/register"
          className="font-medium text-blue-600 hover:text-blue-700 hover:underline"
        >
          Sign Up
        </Link>
      </p>
    </section>
  );
};

export default React.memo(LoginForm);


// import React, {useState} from "react";
// import MessageBox from "../MessageBox";
// import Google from "../../assets/Google.svg";
// import { Link } from "react-router-dom";
// import { validateEmail, validatePassword } from "../../validation/validations";


// const LoginForm = ({ onLogin, loading, alert, onCloseAlert }) => {

//     const [formData, setFormData] = useState({
//         email: "",
//         password: ""
//     });

//     const [showPassword, setShowPassword] = useState(false);
//     const [error, setError] = useState("");

//     const handleInputChange = (e) => {
//             const { name, value } = e.target;

//             setFormData((prev) => ({
//                 ...prev,
//                 [name]: value
//             }));
//     };

//     const handleSubmit = (e) => {
//         e.preventDefault();

//         if(!validateEmail(formData.email)) {
//             setError("Enter a valid email");
//             return;
//         }

//         if(!validatePassword(formData.password)) {
//             setError("8+ chars, uppercase, lowercase, number & special character required.");
//             return;
//         }

//         setError("");

//         onLogin(formData);
//     };

//     return(

//         <section className="flex flex-col justify-center p-8 sm:p-10">

//             <div className="mb-2 flex justify-center md:hidden">
//                 <h1 className="text-2xl font-bold text-gray-900">
//                     🛍️ Smart<span className="text-blue-600">Shop</span>
//                 </h1>
//            </div>
        
//             <div className="mb-4">
        
//                 <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold tracking-wide text-blue-600 ring-1 ring-blue-100">
//                     Welcome Back 👋
//                 </span>
        
//                     <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900">
//                         Log in to
//                         <span className="text-blue-600"> SmartShop</span>
//                     </h2>
        
//                     <p className="mt-1 max-w-sm text-sm leading-6 text-gray-500">
//                         Access your account and continue shopping.
//                     </p>
        
//             </div>
        
//             <MessageBox
//                 type={alert.type}
//                 message={alert.message}
//                 onClose={onCloseAlert}
//             />

//             {error && (
//                 <MessageBox
//                     type="error"
//                     message={error}
//                     onClose={() => setError("")}
//                />
//             )}
        
//                 <form className="flex flex-col gap-3"
//                     onSubmit={handleSubmit}
//                 >
        
//                     {/* Email field */}
//                         <div className="group relative">
//                             <svg
//                                 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 transition-colors duration-200 group-focus-within:text-blue-600"
//                                 viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
//                             >
//                                 <path d="M4 6l8 7 8-7M4 6v12h16V6" />
//                             </svg>
//                             <label htmlFor="email"></label>
//                             <input
//                                 type="email"
//                                 id="email"
//                                 placeholder="Email"
//                                 onChange={handleInputChange}
//                                 name="email"
//                                 value={formData.email}
//                                 required
//                                 className="h-11 w-full rounded-lg border border-gray-200 bg-white pl-9 pr-4 text-sm text-gray-900 outline-none transition-all duration-200 placeholder:text-gray-400 hover:border-gray-300 focus:border-blue-600 focus:ring-4 focus:ring-blue-600/15"
//                             />
//                         </div>
        
//                         {/* Password field */}
//                         <div className="group relative">
//                             <svg
//                                 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 transition-colors duration-200 group-focus-within:text-blue-600"
//                                 viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
//                             >
//                                 <rect x="5" y="11" width="14" height="9" rx="2" />
//                                 <path d="M8 11V8a4 4 0 018 0v3" />
//                             </svg>
//                             <label htmlFor="password"></label>
//                             <input
//                                 id="password"
//                                 type={showPassword ? 'text' : 'password'}
//                                 placeholder="Password"
//                                 onChange={handleInputChange}
//                                 name="password"
//                                 value={formData.password}
//                                 required
//                                 className="h-11 w-full rounded-lg border border-gray-200 bg-white pl-9 pr-10 text-sm text-gray-900 outline-none transition-all duration-200 placeholder:text-gray-400 hover:border-gray-300 focus:border-blue-600 focus:ring-4 focus:ring-blue-600/15"
//                             />
//                                 <button
//                                     type="button"
//                                     onClick={() => setShowPassword((prev) => !prev)}
//                                     aria-label={showPassword ? 'Hide password' : 'Show password'}
//                                     className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition-colors duration-200 hover:text-gray-600"
//                                 >
//                                     <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//                                         <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" />
//                                         <circle cx="12" cy="12" r="3" />
//                                     </svg>
//                                 </button>
//                         </div>

//                         <div className="flex justify-end mb-5">
//                             <Link
//                                 to="/forgot-password"
//                                 className="text-sm font-medium text-indigo-600 hover:text-indigo-700 hover:underline"
//                             >
//                                 Forgot Password?
//                             </Link>
//                         </div>

//                         <button
//                             type="submit"
//                             disabled={loading}
//                             className="mt-1 h-11 w-full rounded-lg bg-blue-600 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md active:translate-y-0 active:scale-[0.98] active:bg-blue-800"
//                         >
//                             {loading ? 'Logging in...' : 'Log In'}
//                         </button>

//                         <div className="mt-5 text-center">
//                             <span className="text-sm text-gray-500">
//                                 Didn't verify your email?{" "}
//                             </span>

//                             <Link
//                                 to="/verify-email"
//                                 className="text-sm font-medium text-indigo-600 hover:underline"
//                             >
//                                  Verify Email
//                             </Link>
//                         </div>
//                 </form>
        
//                 <div className="my-5 flex items-center gap-3">
//                     <div className="h-px flex-1 bg-gray-200"></div>
//                         <span className="text-xs font-medium text-gray-700">
//                             OR
//                         </span>
//                         <div className="h-px flex-1 bg-gray-200"></div>
//                     </div>
//                     <div className="flex flex-col gap-3">
//                         <button
//                             type="button"
//                             className="flex h-11 items-center justify-center gap-3 rounded-lg border border-gray-200 bg-white text-sm font-medium text-gray-800 transition hover:bg-gray-50"
//                         >
//                             <img
//                                 src={Google}
//                                 alt="Google"
//                                 className="h-5 w-5"
//                             />
//                                 Continue with Google
//                             </button>
//                             </div>
        
//                                 <p className="mt-4 text-center text-sm text-gray-500">
//                                     Don't have an account?{' '}
//                                     <Link to="/register" className="cursor-pointer font-medium text-blue-600 transition-colors hover:text-blue-700 hover:underline">
//                                         Signup
//                                     </Link>
//                                 </p>
        
//         </section>

//     );
// }
    
// export default React.memo(LoginForm);