import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react'
import { baseQueryWithReauth } from './baseQuery';

export const productApi = createApi({
    reducerPath: 'productApi',

    baseQuery : baseQueryWithReauth,

    endpoints: (builder) => ({

    getProducts: builder.query({

    query: ({
        page = 1,
        limit = 12,
        category = "",
        brand = "",
        minPrice = "",
        maxPrice = "",
        sort = "newest",
        search = "",
    } = {}) => ({

        url: "/products/",
        method: "GET",

        params: {
            page,
            limit,
            sort,

            // Send filters only when they have a value
            ...(category && { category }),
            ...(brand && { brand }),

            ...(minPrice !== "" && { minPrice }),
            ...(maxPrice !== "" && { maxPrice }),

            // Send search only when it is not empty
            ...(search.trim() && { search: search.trim() }),
        },
    }),
}),

    getProductById: builder.query({
        query: (id) => ({
                url: `/products/${id}`,
                method: 'GET',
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