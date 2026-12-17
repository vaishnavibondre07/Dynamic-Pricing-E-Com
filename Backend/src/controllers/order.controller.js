import mongoose from "mongoose";
import Order from "../models/order.model.js";
import Product from "../models/product.model.js";


// Custom controller error
const createError = (status, message) => {

    const error = new Error(message);
    error.status = status;

    return error;
};


// Place an order
export const createOrder = async (req, res) => {

    const session = await mongoose.startSession();

    try {

        const userId = req.user._id || req.user.id;

        const { items, shippingAddress } = req.body;

        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Order items are required"
            });
        }

        if (
            typeof shippingAddress !== "string" ||
            !shippingAddress.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Shipping address is required"
            });
        }

        let newOrder;

        await session.withTransaction(async () => {

            const orderItems = [];

            let totalAmount = 0;

            for (const item of items) {

                const { productId, quantity } = item;

                if (
                    !mongoose.isValidObjectId(productId) ||
                    !Number.isSafeInteger(quantity) ||
                    quantity < 1
                ) {

                    throw createError(
                        400,
                        "Invalid product or quantity"
                    );
                }

                // Find product and deduct stock atomically
                const product = await Product.findOneAndUpdate(
                    {
                        _id: productId,
                        isActive: true,
                        stock: { $gte: quantity }
                    },
                    {
                        $inc: { stock: -quantity }
                    },
                    {
                        new: true,
                        session
                    }
                );

                if (!product) {

                    throw createError(
                        400,
                        "Product unavailable or insufficient stock"
                    );
                }

                // Get the latest price from the database
                const price = product.currentPrice;

                orderItems.push({
                    product: product._id,
                    title: product.title,
                    quantity,
                    price
                });

                // Calculate total using minor currency units
                totalAmount += Math.round(price * 100) * quantity;
            }

            // Create order inside transaction
            const [order] = await Order.create(
                [
                    {
                        user: userId,
                        items: orderItems,
                        totalAmount: totalAmount / 100,
                        shippingAddress,
                        status: "processing"
                    }
                ],
                { session }
            );

            newOrder = order;
        });

        return res.status(201).json({
            success: true,
            message: "Order placed successfully",
            order: newOrder
        });

    } catch (error) {

        console.error(error);

        return res.status(error.status || 500).json({
            success: false,
            message: error.status
                ? error.message
                : "Unable to place order"
        });

    } finally {

        await session.endSession();
    }
};


// Get logged-in user's orders
export const getOrders = async (req, res) => {

    try {

        const userId = req.user._id || req.user.id;

        const orders = await Order.find({
            user: userId
        })
            .populate("items.product", "title images")
            .sort({ createdAt: -1 })
            .lean();

        return res.status(200).json({
            success: true,
            totalOrders: orders.length,
            orders
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: "Unable to fetch orders"
        });
    }
};


// Get individual order
export const getSingleOrder = async (req, res) => {

    try {

        const { id } = req.params;

        const userId = req.user._id || req.user.id;

        if (!mongoose.isValidObjectId(id)) {

            return res.status(400).json({
                success: false,
                message: "Invalid order ID"
            });
        }

        const order = await Order.findOne({
            _id: id,
            user: userId
        }).populate("items.product", "title images");

        if (!order) {

            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }

        return res.status(200).json({
            success: true,
            order
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: "Unable to fetch order"
        });
    }
};


// Cancel order
export const cancelOrder = async (req, res) => {

    const session = await mongoose.startSession();

    try {

        const { id } = req.params;

        const userId = req.user._id || req.user.id;

        if (!mongoose.isValidObjectId(id)) {

            return res.status(400).json({
                success: false,
                message: "Invalid order ID"
            });
        }

        await session.withTransaction(async () => {

            const order = await Order.findOneAndUpdate(
                {
                    _id: id,
                    user: userId,
                    status: "processing"
                },
                {
                    $set: {
                        status: "cancelled",
                        cancelledAt: new Date()
                    }
                },
                {
                    new: true,
                    session
                }
            );

            if (!order) {

                throw createError(
                    400,
                    "Order not found or cannot be cancelled"
                );
            }

            // Restore product stock
            for (const item of order.items) {

                const result = await Product.updateOne(
                    { _id: item.product },
                    {
                        $inc: {
                            stock: item.quantity
                        }
                    },
                    { session }
                );

                if (result.matchedCount === 0) {

                    throw createError(
                        409,
                        "Unable to restore product stock"
                    );
                }
            }
        });

        return res.status(200).json({
            success: true,
            message: "Order cancelled successfully"
        });

    } catch (error) {

        return res.status(error.status || 500).json({
            success: false,
            message: error.status
                ? error.message
                : "Unable to cancel order"
        });

    } finally {

        await session.endSession();
    }
};


// Admin: Get all orders
export const getAllOrders = async (req, res) => {

    try {

        const orders = await Order.find()
            .populate("user", "fullName email")
            .populate("items.product", "title images")
            .sort({ createdAt: -1 })
            .lean();

        return res.status(200).json({
            success: true,
            totalOrders: orders.length,
            orders
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: "Unable to fetch orders"
        });
    }
};


// Admin: Update order status
export const updateOrderStatus = async (req, res) => {

    try {

        const { id } = req.params;
        const { status } = req.body;

        if (!mongoose.isValidObjectId(id)) {

            return res.status(400).json({
                success: false,
                message: "Invalid order ID"
            });
        }

        // Allowed status transitions
        const previousStatus = {
            shipped: "processing",
            delivered: "shipped"
        };

        if (!["shipped", "delivered"].includes(status)) {

            return res.status(400).json({
                success: false,
                message: "Invalid order status"
            });
        }

        const updateData = { status };

        if (status === "delivered") {
            updateData.deliveredAt = new Date();
        }

        const order = await Order.findOneAndUpdate(
            {
                _id: id,
                status: previousStatus[status]
            },
            {
                $set: updateData
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!order) {

            return res.status(400).json({
                success: false,
                message: "Order not found or invalid status transition"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Order status updated successfully",
            order
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: "Unable to update order status"
        });
    }
};