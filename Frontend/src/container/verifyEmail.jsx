import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import OTPVerification from "../components/auth/OTPVerification";
import MessageBox from "../components/MessageBox";

import {
    useVerifyEmailMutation,
    useResendOTPMutation,
} from "../features/authApi";

const VerifyEmail = () => {

    const location = useLocation();
    const navigate = useNavigate();

    const email = location.state?.email;

    const [verifyEmail, { isLoading: isVerifying }] =
        useVerifyEmailMutation();

    const [resendOtp, { isLoading: isResending }] =
        useResendOTPMutation();

    const [alert, setAlert] = useState({
        type: "",
        message: "",
    });

    const [timer, setTimer] = useState(60);
    const [canResend, setCanResend] = useState(false);

    const onCloseAlert = () => {
        setAlert({
            type: "",
            message: "",
        });
    };

    useEffect(() => {

        if (timer <= 0) {
            setCanResend(true);
            return;
        }

        const interval = setInterval(() => {
            setTimer((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(interval);

    }, [timer]);

    const handleVerifyOtp = async (otp) => {

        if (!otp) {
            setAlert({
                type: "error",
                message: "Please enter the OTP.",
            });

            return;
        }

        try {

            await verifyEmail({
                email,
                otp,
            }).unwrap();

            setAlert({
                type: "success",
                message: "Email verified successfully.",
            });

            setTimeout(() => {
                navigate("/login");
            }, 1200);

        } catch (error) {

            setAlert({
                type: "error",
                message:
                    error?.data?.message ||
                    "Invalid OTP.",
            });

        }
    };

    const handleResendOtp = async () => {

        try {

            await resendOtp({
                email,
            }).unwrap();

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
                    error?.status === 429
                        ? "Too many requests. Please try again later."
                        : error?.data?.message ||
                          "Failed to resend OTP.",
            });

        }
    };

    if (!email) {
        return (
            <main className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
                <div className="rounded-xl bg-white p-8 shadow-lg text-center max-w-md w-full">

                    <h2 className="text-xl font-semibold text-red-600">
                        Email not found
                    </h2>

                    <p className="mt-2 text-sm text-gray-500">
                        Please register again to continue.
                    </p>

                    <Link
                        to="/register"
                        className="mt-6 inline-block rounded-lg bg-blue-600 px-5 py-2.5 text-white font-medium hover:bg-blue-700 transition"
                    >
                        Register
                    </Link>

                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen flex items-center justify-center bg-gray-100 p-4">

            <MessageBox
                type={alert.type}
                message={alert.message}
                onClose={onCloseAlert}
            />

            <div className="w-full max-w-md">

                <OTPVerification
                    embedded
                    title="Verify Your Email"
                    subtitle="Enter the 6-digit verification code sent to"
                    email={email}
                    buttonText={
                        isVerifying
                            ? "Verifying..."
                            : "Verify Email"
                    }
                    onSubmit={handleVerifyOtp}
                    onResend={handleResendOtp}
                    canResend={canResend}
                    timer={timer}
                    onBack={() => navigate("/login")}
                />

                {isResending && (
                    <p className="mt-4 text-center text-sm text-gray-500">
                        Sending OTP...
                    </p>
                )}

            </div>

        </main>
    );
};

export default React.memo(VerifyEmail);
