import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react'
import { baseQueryWithReauth } from './baseQuery';

export const productApi = createApi({
    reducerPath: 'productApi',

    baseQuery : baseQueryWithReauth,

    endpoints: (builder) => ({

        getProducts: builder.query({
            query: () => ({
                url: '/products/',
            }),
        }),

        getProductById: builder.query({
            query: (id) => ({
                url: `/products/${id}`,
            }),
        }),

        createProduct: builder.mutation({
            query: (product) => ({
                url: '/products',
                method: 'POST',
                body: product,
            }),
        }),

        updateProduct: builder.mutation({
            query: ({ id, product }) => ({
                url: `/products/${id}`,
                method: 'PUT',
                body: product,id
            }),
        }),

        deleteProduct: builder.mutation({
            query: (id) => ({
                url : `/products/${id}`,
                method: 'DELETE',
                body: id
            })
        })
    })
})

export const { useGetProductsQuery, useGetProductByIdQuery, useCreateProductMutation, useUpdateProductMutation, useDeleteProductMutation} = productApi;