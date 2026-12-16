import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  useRegisterUserMutation,
  useGoogleLoginMutation,
} from "../features/authApi";

import RegisterLeftPanel from "../components/auth/RegistrationLeftPanel";
import RegisterForm from "../components/auth/RegistrationForm";

const RegisterUser = () => {
  const [registerUser, { isLoading }] = useRegisterUserMutation();

  const [googleRegister, { isLoading: isGoogleLoading }] =
    useGoogleLoginMutation();

  const navigate = useNavigate();

  const [alert, setAlert] = useState({
    type: "",
    message: "",
  });

  const onCloseAlert = () => {
    setAlert({
      type: "",
      message: "",
    });
  };

  const handleRegister = async (formData) => {
    try {
      await registerUser(formData).unwrap();

      navigate("/verify-email", {
        state: {
          email: formData.email,
        },
      });

    } catch (error) {
      setAlert({
        type: "error",
        message:
          error?.data?.message || "Registration failed. Please try again.",
      });
    }
  };

  const handleGoogleRegister = async (credential) => {
    try {
      await googleRegister(credential).unwrap();

      setAlert({
        type: "success",
        message: "Registration Successful!",
      });

      navigate("/dashboard");

    } catch (error) {
      setAlert({
        type: "error",
        message:
          error?.data?.message || "Google Sign Up Failed",
      });
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 p-4 md:flex md:items-center md:justify-center">

        <div className="grid w-full max-w-5xl grid-cols-1 md:grid-cols-[5fr_7fr] rounded-2xl bg-white shadow-xl shadow-gray-900/10">

            <RegisterLeftPanel />

            <RegisterForm
              onRegister={handleRegister}
              onGoogleLogin={handleGoogleRegister}
              loading={isLoading || isGoogleLoading}
              alert={alert}
              onCloseAlert={onCloseAlert}
            />

          </div>
    </main>
  );
};

export default RegisterUser;