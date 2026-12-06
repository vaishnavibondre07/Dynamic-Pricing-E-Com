import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import Register from "./pages/Register";
import VerifyEmail from "./container/verifyEmail";
import DashboardContanier from "./container/dashboardContainer"
import Products from "./pages/Products";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/verify-email" element={<VerifyEmail />} />
      <Route path="/dashboard" element={<DashboardContanier/>} />
      <Route path="/products" element={<Products />} />
    </Routes>
  );
}

export default App;

// import LoginUser from "./container/LoginUser"

// function App() {

//   return (
//     <>
//       < LoginUser />
//     </>
   
//   )
// }

// export default App
