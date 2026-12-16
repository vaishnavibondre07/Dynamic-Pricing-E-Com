import React, { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import OTPVerification from "../components/auth/OTPVerification";
import MessageBox from "../components/MessageBox";

import {
  useForgotPasswordMutation,
  useVerifyForgotPasswordOTPMutation,
  useResetPasswordMutation,
} from "../features/authApi";

import {
  validateEmail,
  validatePassword,
} from "../validation/validations";

const ForgotPassword = () => {
  const navigate = useNavigate();

  const [forgotPassword, { isLoading: isSendingOtp }] =
    useForgotPasswordMutation();

  const [verifyOtp, { isLoading: isVerifyingOtp }] =
    useVerifyForgotPasswordOTPMutation();

  const [resetPassword, { isLoading: isResettingPassword }] =
    useResetPasswordMutation();

  const [step, setStep] = useState(1);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [alert, setAlert] = useState({
    type: "",
    message: "",
  });

  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);

  const steps = ["Email", "OTP", "Reset"];

  const onCloseAlert = () => {
    setAlert({
      type: "",
      message: "",
    });
  };

  useEffect(() => {
    let interval;

    if (step === 2 && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }

    if (timer === 0) {
      setCanResend(true);
    }

    return () => clearInterval(interval);
  }, [timer, step]);

  const handleSendOtp = useCallback(
    async (e) => {
      e.preventDefault();

      if (!validateEmail(email)) {
        setAlert({
          type: "error",
          message: "Enter a valid email address.",
        });
        return;
      }

      try {
        await forgotPassword({ email }).unwrap();

        setAlert({
          type: "success",
          message: "OTP sent successfully.",
        });

        setStep(2);
        setTimer(60);
        setCanResend(false);
      } catch (error) {
        setAlert({
          type: "error",
          message:
            error?.data?.message ||
            "Failed to send OTP.",
        });
      }
    },
    [email, forgotPassword]
  );

  const handleResendOtp = useCallback(async () => {
    try {
      await forgotPassword({ email }).unwrap();

      setAlert({
        type: "success",
        message: "OTP resent successfully.",
      });

      setTimer(60);
      setCanResend(false);
    } catch (error) {
      setAlert({
        type: "error",
        message:
          error?.data?.message ||
          "Failed to resend OTP.",
      });
    }
  }, [email, forgotPassword]);

  const handleVerifyOtp = useCallback(
    async (otp) => {
      if (!otp) {
        setAlert({
          type: "error",
          message: "Please enter OTP.",
        });

        return;
      }

      try {
        await verifyOtp({
          email,
          otp,
        }).unwrap();

        setAlert({
          type: "success",
          message: "OTP verified successfully.",
        });

        setStep(3);
      } catch (error) {
        setAlert({
          type: "error",
          message:
            error?.data?.message ||
            "Invalid OTP.",
        });
      }
    },
    [email, verifyOtp]
  );

  const handleResetPassword = useCallback(
    async (e) => {
      e.preventDefault();

      if (!validatePassword(password)) {
        setAlert({
          type: "error",
          message:
            "Password must contain uppercase, lowercase, number and special character.",
        });

        return;
      }

      try {
        await resetPassword({
          email,
          newPassword: password,
        }).unwrap();

        setAlert({
          type: "success",
          message:
            "Password reset successfully.",
        });

        setTimeout(() => {
          navigate("/");
        }, 1200);
      } catch (error) {
        setAlert({
          type: "error",
          message:
            error?.data?.message ||
            "Failed to reset password.",
        });
      }
    },
    [email, password, resetPassword, navigate]
  );

    return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <MessageBox
        type={alert.type}
        message={alert.message}
        onClose={onCloseAlert}
      />

      <div className="w-full max-w-md rounded-2xl bg-white shadow-xl shadow-gray-900/10 border border-gray-100 p-6 sm:p-8">

        {/* Progress */}
        <div className="flex justify-between gap-2 mb-8">
          {steps.map((item, index) => (
            <div
              key={item}
              className="flex-1"
            >
              <div
                className={`h-1 rounded-full transition-colors
                  ${
                    step > index + 1
                      ? "bg-green-500"
                      : step === index + 1
                      ? "bg-blue-600"
                      : "bg-gray-200"
                  }`}
              />

              <p
                className={`mt-2 text-center text-xs font-medium
                  ${
                    step === index + 1
                      ? "text-blue-600"
                      : "text-gray-400"
                  }`}
              >
                {item}
              </p>
            </div>
          ))}
        </div>

        {/* STEP 1 */}
        {step === 1 && (
          <>
            <div className="mb-6">
              <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600 ring-1 ring-blue-100">
                Forgot Password
              </span>

              <h1 className="mt-3 text-3xl font-bold text-gray-900">
                Reset your password
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                Enter your registered email address and we'll send you a verification code.
              </p>
            </div>

            <form
              onSubmit={handleSendOtp}
              className="space-y-5"
            >
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 w-full rounded-lg border border-gray-200 px-4 text-sm outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-600/15"
              />

              <button
                type="submit"
                disabled={isSendingOtp}
                className="h-11 w-full rounded-lg bg-blue-600 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-400"
              >
                {isSendingOtp ? "Sending OTP..." : "Send OTP"}
              </button>

              <p className="text-center text-sm text-gray-500">
                Remember your password?{" "}
                <Link
                  to="/login"
                  className="font-medium text-blue-600 hover:underline"
                >
                  Login
                </Link>
              </p>
            </form>
          </>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <OTPVerification
            embedded
            title="Verify OTP"
            subtitle="Enter the verification code sent to"
            email={email}
            buttonText={
              isVerifyingOtp
                ? "Verifying..."
                : "Verify OTP"
            }
            onSubmit={handleVerifyOtp}
            onResend={handleResendOtp}
            canResend={canResend}
            timer={timer}
            onBack={() => setStep(1)}
            alert={alert}
            onCloseAlert={onCloseAlert}
          />
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <>
            <div className="mb-6">
              <span className="inline-flex items-center rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-600 ring-1 ring-green-100">
                Create New Password
              </span>

              <h1 className="mt-3 text-3xl font-bold text-gray-900">
                Reset Password
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                Choose a strong password for your account.
              </p>
            </div>

            <form
              onSubmit={handleResetPassword}
              className="space-y-5"
            >
              <input
                type="password"
                placeholder="New Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-11 w-full rounded-lg border border-gray-200 px-4 text-sm outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-600/15"
              />

              <button
                type="submit"
                disabled={isResettingPassword}
                className="h-11 w-full rounded-lg bg-blue-600 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-400"
              >
                {isResettingPassword
                  ? "Resetting..."
                  : "Reset Password"}
              </button>
            </form>
          </>
        )}
      </div>
    </main>
  );
};

export default React.memo(ForgotPassword);
