import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware.js";

import {
  addReview,
  getProductReviews,
  updateReview,
  deleteReview,
} from "../controllers/review.controller.js";

const reviewRoutes = Router();

// Public route
reviewRoutes.get("/product/:productId", getProductReviews);

// Protected routes
reviewRoutes.post(
  "/product/:productId",
  authMiddleware,
  addReview
);

reviewRoutes.put(
  "/:reviewId",
  authMiddleware,
  updateReview
);

reviewRoutes.delete(
  "/:reviewId",
  authMiddleware,
  deleteReview
);

export default reviewRoutes;

