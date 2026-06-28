import { Router } from "express";
import { addProduct, getProducts } from "../controllers/product.controller.js";

const productRoutes = Router()

productRoutes.get("/get-products", getProducts);
productRoutes.post("/add-product", addProduct);

export default productRoutes;