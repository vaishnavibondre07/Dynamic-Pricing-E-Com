import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware.js";
import {addReview,getReviewsByProduct, updateReview, deleteReview } from "../controllers/review.controller.js";

const reviewRoutes = Router();


reviewRoutes.get("/product/:productId", getReviewsByProduct);

// Protected routes (login required)
reviewRoutes.post("/", authMiddleware, addReview);

reviewRoutes.put("/:id", authMiddleware, updateReview);

reviewRoutes.delete("/:id", authMiddleware, deleteReview);

export default reviewRoutes;