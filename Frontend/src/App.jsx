import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import Register from "./pages/Register";
import VerifyEmail from "./container/verifyEmail";
import DashboardContanier from "./container/dashboardContainer"
import Products from "./pages/Products";
import ProductDetailsContainer from "./container/productDetails";
import ProductsContainer from "./container/productsConatiner";
import CartContainer from "./container/cartContainer";


function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/verify-email" element={<VerifyEmail />} />
      <Route path="/dashboard" element={<DashboardContanier/>} />
      <Route path="/products" element={<Products />} />
      <Route path="/dashboard/products" element={<ProductsContainer />}/>
      <Route path="/dashboard/products/:id" element={<ProductDetailsContainer />}/>
      <Route path="/dashboard/cart" element={<CartContainer />} />
    </Routes>
  );
}

export default App;
