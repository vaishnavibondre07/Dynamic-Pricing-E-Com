import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react'
import { baseQueryWithReauth } from './baseQuery';

export const orderApi = createApi({
    reducerPath: 'orderApi',

    baseQuery : baseQueryWithReauth,

    endpoints: (builder) => ({

        getOrders: builder.query({
            query: () => ({
                url: '/orders/',
            }),
        }),

        getOrderById: builder.query({
            query: (id) => ({
                url: `/orders/${id}`,
            }),
        }),

        createOrder: builder.mutation({
            query: (order) => ({
                url: '/orders',
                method: 'POST',
                body: order,
            }),
        }),

        updateOrder: builder.mutation({
            query: ({ id, order }) => ({
                url: `/orders/${id}`,
                method: 'PUT',
                body: order
            }),
        }),

        deleteOrder: builder.mutation({
            query: (id) => ({
                url : `/orders/${id}`,
                method: 'DELETE',
                body: id
            })
        })
    })
})

export const { useGetOrdersQuery, useGetOrderByIdQuery, useCreateOrderMutation, useUpdateOrderMutation, useDeleteOrderMutation} = orderApi;