import React, { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { User, AtSign, Mail, Phone, Lock, Eye, EyeOff, UserPlus} from "lucide-react";
import MessageBox from "../MessageBox";
import Input from "../Input";

import { validateEmail, validatePassword, validatePhone, validateUsername, validateName } from "../../validation/validations";

const RegisterForm = ({ onRegister, onGoogleLogin, loading, alert, onCloseAlert,}) => {

     const [formData, setFormData] = useState({
       name: "",
       username: "",
       email: "",
       phone: "",
       password: "",
       confirmPassword: "",
    });

    const [errors, setError] = useState();

    const [showPassword, setShowPassword] = useState({
         password: false,
         confirmPassword: false,
    });

    const handleInputChange = useCallback((e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
          ...prev,
          [name]: value,
        }));

        setError((prev) => ({
           ...prev,
           [name]: "",
           }));
        }, []);

        const togglePassword = useCallback((field) => {
            setShowPassword((prev) => ({
                ...prev,
                [field]: !prev[field],
             }));
        }, []);

        const handleSubmit = useCallback(
            (e) => {
               e.preventDefault();

               const newErrors = {};

               if (!validateName(formData.name)){
                   setError("Please enter your full name.");
               }

               if (!validateUsername(formData.username)){
                   setError("Username should contain only letters, numbers and underscores.");
               }

      if (!validateEmail(formData.email)){
          setError("Please enter a valid email address.");
      }

      if (!validatePhone(formData.phone)){
          setError("Please enter a valid phone number.");
      }

      if (!validatePassword(formData.password)){
        setError("Password must contain uppercase, lowercase, number and special character.");
        }

      if (formData.confirmPassword !== formData.password){
        setError("Passwords do not match.");
      }

      setError("");
      onRegister(formData);
    },
    [formData, onRegister]
  );

  return (
    
        <section className="flex flex-col justify-center p-4 lg:p-7">
            {/* Heading */}
            <div className="mb-4">
                <div className="hidden h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 md:flex">
                    <UserPlus className="text-indigo-600" size={20} />
                </div>

                <div className="mb-2 flex justify-center md:hidden">
                   <h1 className="text-2xl font-bold text-gray-900">
                      🛍️ Smart<span className="text-blue-600">Shop</span>
                  </h1>
                </div>

                <h2 className="text-2xl font-bold text-slate-900">
                     Create your account
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Already have an account?{" "}
                  <Link
                    to="/login"
                    className="font-semibold text-indigo-600 hover:text-indigo-700"
                  >
                   Sign In
                  </Link>
                </p>
            </div>

            <MessageBox
              type={alert.type}
              message={alert.message}
              onClose={onCloseAlert}
           />

            <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                <Input
                  id="name"
                  label="Name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  leftIcon={User}
                  autoComplete="name"
                />

                <Input
                  id="username"
                  label="Username"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  placeholder="john_doe"
                  leftIcon={AtSign}
                  autoComplete="username"
                />

                <Input
                  id="email"
                  label="Email Address"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="john@example.com"
                  leftIcon={Mail}
                  autoComplete="email"
                />

                <Input
                  id="phone"
                  label="Phone Number"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+91 9876543210"
                  leftIcon={Phone}
                  autoComplete="tel"
                />

                {/* Password */}
                <div className="space-y-1">
                    <label
                        htmlFor="password"
                        className="block text-sm font-medium text-slate-700"
                    >
                        Password
                    </label>

                    <div className="flex items-center rounded-xl border bg-white">
                        <div className="pl-2 text-slate-400">
                           <Lock size={16} />
                  </div>

                  <input
                    id="password"
                    name="password"
                    type={showPassword.password ? "text" : "password"}
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="Enter your password"
                    autoComplete="new-password"
                    className="w-full rounded-xl bg-transparent px-2 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none disabled:cursor-not-allowed disabled:bg-slate-50"
                  />

                  <button
                      type="button"
                       onClick={() => togglePassword("password")}
                       className="px-2 text-slate-400 hover:text-slate-600"
                  >
                      {showPassword.password ? (
                      <EyeOff size={16} />
                        ) : (
                       <Eye size={16} />
                     )}
                  </button>
                 </div>
                </div>

                 {/* Confirm Password */}
                <div className="space-y-1">
                    <label
                        htmlFor="confirmPassword"
                        className="block text-sm font-medium text-slate-700"
                    >
                       Confirm Password
                    </label>

                    <div className="flex items-center rounded-xl border bg-white">
                        <div className="pl-2 text-slate-400">
                            <Lock size={16} />
                        </div>

                        <input
                          id="confirmPassword"
                          name="confirmPassword"
                          type={showPassword.confirmPassword ? "text" : "password"}
                          value={formData.confirmPassword}
                          onChange={handleInputChange}
                          placeholder="Confirm your password"
                          autoComplete="new-password"
                          className="w-full rounded-xl bg-transparent px-2 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none disabled:cursor-not-allowed disabled:bg-slate-50"
                        />

                        <button
                           type="button"
                           onClick={() => togglePassword("confirmPassword")}
                           className="px-2 text-slate-400 hover:text-slate-600"
                        >
                           {showPassword.confirmPassword ? (
                             <EyeOff size={16} />
                           ) : (
                            <Eye size={16} />
                           )}
                        </button>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex h-12 w-full items-center justify-center rounded-xl bg-indigo-600 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-indigo-700 hover:shadow-md active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-indigo-400"
                >
                   {loading ? "Creating Account..." : "Create Account"}
                </button>
            </form>

            {/* Divider */}
            <div className="my-3 flex items-center gap-4">
                <div className="h-px flex-1 bg-slate-200" />
                    <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
                        Or continue with
                    </span>
                <div className="h-px flex-1 bg-slate-200" />
            </div>

            {/* Google Login */}
           <div className="flex justify-center">
              <GoogleLogin
                  theme="outline"
                  size="large"
                  shape="rectangular"
                  text="signup_with"
                  onSuccess={(credentialResponse) =>onGoogleLogin(credentialResponse.credential)}
                  onError={() => console.log("Google Signup Failed")}
              />
           </div>

            {/* Footer */}
            <p className="mt-4 text-center text-xs leading-6 text-slate-500">
                 By creating an account, you agree to our{" "}
                <Link
                   to="/terms"
                   className="font-medium text-indigo-600 hover:underline"
                >
                  Terms of Service
                </Link>{" "}
                    and{" "}
                <Link
                   to="/privacy"
                   className="font-medium text-indigo-600 hover:underline"
                >
                    Privacy Policy
                </Link>
            </p>
        </section>
    );
  
};

export default React.memo(RegisterForm);