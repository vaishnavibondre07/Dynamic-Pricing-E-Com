import { useState } from 'react';
import { useLoginUserMutation, useGoogleLoginMutation } from '../features/authApi';
import LoginLeftPanel from '../components/auth/LoginLeftPanel';
import LoginForm from '../components/auth/LoginForm';
import { useNavigate } from 'react-router-dom';


const LoginUser = () => {

    const [login, { isLoading }] = useLoginUserMutation();

    const [googleLogin , { isLoading: isGoogleLoading }] = useGoogleLoginMutation();
    
    const navigate = useNavigate();

    const [alert, setAlert] = useState({
        type: "",
        message: ""
    });

    const onCloseAlert = () => {
        setAlert({
            type: "",
            message: ""
        });
    };

    console.log("abc");

    // 
    
    const handleLogin = async (formData) => {
    try {
      await login(formData).unwrap();

      // Login successful
      navigate("/dashboard");

    } catch (error) {
      // Email not verified
      if (error?.data?.code === "EMAIL_NOT_VERIFIED") {
        navigate("/verify-email", {
          state: {
            email: error.data.email,
          },
        });

        return;
      }

      // Other errors
      setAlert({
        type: "error",
        message: error?.data?.message || "Invalid email or password.",
      });
    }
  };

  const handleGoogleLogin = async (credential) => {

      try {

            await googleLogin(credential).unwrap();

        setAlert({
            type: "success",
            message: "Login Successful!",
        });

        navigate("/dashboard");

    } catch (error) {

        setAlert({
            type: "error",
            message:
                error?.data?.message ||
                "Google Login Failed",
        });

    }

};

 

    return (
        <main className="h-screen w-full flex items-center justify-center overflow-hidden bg-gray-100 p-4">

            <div className="grid w-full max-w-4xl grid-cols-1 md:grid-cols-2 overflow-hidden rounded-2xl bg-white shadow-xl shadow-gray-900/10">

                    <LoginLeftPanel />

                    <LoginForm
                        onLogin={handleLogin}
                        onGoogleLogin={handleGoogleLogin}
                        loading={isLoading}
                        alert={alert}
                        onCloseAlert={onCloseAlert}
                    />

            </div>

        </main>
    )
}

export default LoginUser;
