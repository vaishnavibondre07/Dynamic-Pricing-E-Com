import { useState } from 'react';
import { useLoginMutation } from '../features/authApi';
import LoginLeftPanel from '../components/auth/LoginLeftPanel';
import LoginForm from '../components/auth/LoginForm';


const LoginUser = () => {
    const [login, { isLoading }] = useLoginMutation();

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

    const handleLogin = async (formData) => {
        try {
            await login(formData).unwrap();

            setAlert({
                type: "success",
                message: "Login Successful!"
            });

        } catch (error) {
            setAlert({
                type: "error",
                message: error?.data?.message || "Invalid credentials"
            });
        }
    };

 

    return (
        <main className="h-screen w-full flex items-center justify-center overflow-hidden bg-gray-100 p-4">

            <div className="grid w-full max-w-4xl grid-cols-1 md:grid-cols-2 overflow-hidden rounded-2xl bg-white shadow-xl shadow-gray-900/10">

                    <LoginLeftPanel />

                    <LoginForm
                        onLogin={handleLogin}
                        loading={isLoading}
                        alert={alert}
                        onCloseAlert={onCloseAlert}
                    />

            </div>

        </main>
    )
}

export default LoginUser;
