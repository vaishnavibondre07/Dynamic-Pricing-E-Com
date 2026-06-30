import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { authorizeRoles } from "../middleware/role.middleware.js";
import { addProduct, deleteProduct, getProducts, getSingleProduct, updateProduct } from "../controllers/product.controller.js";

const productRoutes = Router()

productRoutes.get("/", getProducts);
productRoutes.get("/:id", getSingleProduct);

productRoutes.post("/", authMiddleware, authorizeRoles("admin"),addProduct);

productRoutes.put("/:id", authMiddleware, authorizeRoles("admin"), updateProduct);

productRoutes.delete("/:id", authMiddleware, authorizeRoles("admin"), deleteProduct);


export default productRoutes;