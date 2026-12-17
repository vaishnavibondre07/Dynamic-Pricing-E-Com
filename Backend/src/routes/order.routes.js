import { Router } from "express";

import { authMiddleware } from "../middleware/auth.middleware.js";
import { authorizeRoles } from "../middleware/role.middleware.js";

import {
    createOrder,
    getOrders,
    getSingleOrder,
    cancelOrder,
    getAllOrders,
    updateOrderStatus
} from "../controllers/order.controller.js";

const orderRoutes = Router();


// Customer routes

orderRoutes.post(
    "/",
    authMiddleware,
    createOrder
);

orderRoutes.get(
    "/",
    authMiddleware,
    getOrders
);


// Admin routes

orderRoutes.get(
    "/admin/all",
    authMiddleware,
    authorizeRoles("admin"),
    getAllOrders
);

orderRoutes.patch(
    "/:id/status",
    authMiddleware,
    authorizeRoles("admin"),
    updateOrderStatus
);


// Individual order routes

orderRoutes.get(
    "/:id",
    authMiddleware,
    getSingleOrder
);

orderRoutes.patch(
    "/:id/cancel",
    authMiddleware,
    cancelOrder
);

export default orderRoutes;