import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "./baseQuery";

export const orderApi = createApi({

    reducerPath: "orderApi",

    baseQuery: baseQueryWithReauth,

    tagTypes: ["Orders"],

    endpoints: (builder) => ({

        // Get customer's orders
        getOrders: builder.query({
            query: () => ({
                url: "/orders",
                method: "GET",
            }),

            providesTags: ["Orders"],
        }),

        // Get individual order
        getOrderById: builder.query({
            query: (id) => ({
                url: `/orders/${id}`,
                method: "GET",
            }),

            providesTags: ["Orders"],
        }),

        // Place order
        createOrder: builder.mutation({
            query: (order) => ({
                url: "/orders",
                method: "POST",
                body: order,
            }),

            invalidatesTags: ["Orders"],
        }),

        // Cancel order
        cancelOrder: builder.mutation({
            query: (id) => ({
                url: `/orders/${id}/cancel`,
                method: "PATCH",
            }),

            invalidatesTags: ["Orders"],
        }),

        // Admin: Get all orders
        getAllOrders: builder.query({
            query: () => ({
                url: "/orders/admin/all",
                method: "GET",
            }),

            providesTags: ["Orders"],
        }),

        // Admin: Update order status
        updateOrderStatus: builder.mutation({
            query: ({ id, status }) => ({
                url: `/orders/${id}/status`,
                method: "PATCH",
                body: { status },
            }),

            invalidatesTags: ["Orders"],
        }),

    }),

});

export const {
    useGetOrdersQuery,
    useGetOrderByIdQuery,
    useCreateOrderMutation,
    useCancelOrderMutation,
    useGetAllOrdersQuery,
    useUpdateOrderStatusMutation,
} = orderApi;