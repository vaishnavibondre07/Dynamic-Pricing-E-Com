import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "./baseQuery";

export const reviewApi = createApi({

  reducerPath: "reviewApi",

  baseQuery: baseQueryWithReauth,

  tagTypes: ["Review"],

  endpoints: (builder) => ({

    // Get product reviews
    getProductReviews: builder.query({

      query: ({
        productId,
        page = 1,
        limit = 5,
      }) => ({

        url: `/reviews/product/${productId}`,

        method: "GET",

        params: {
          page,
          limit,
        },

      }),

      providesTags: (result, error, { productId }) => [
        {
          type: "Review",
          id: productId,
        },
      ],

    }),

    // Add review
    addReview: builder.mutation({

      query: ({ productId, rating, comment }) => ({

        url: `/reviews/product/${productId}`,

        method: "POST",

        body: {
          rating,
          comment,
        },

      }),

      invalidatesTags: (result, error, { productId }) =>
        error
          ? []
          : [{ type: "Review", id: productId }],

    }),

    // Update review
    updateReview: builder.mutation({

      query: ({ reviewId, rating, comment }) => ({

        url: `/reviews/${reviewId}`,

        method: "PUT",

        body: {
          rating,
          comment,
        },

      }),

      invalidatesTags: (result, error, { productId }) =>
        error
          ? []
          : [{ type: "Review", id: productId }],

    }),

    // Delete review
    deleteReview: builder.mutation({

      query: ({ reviewId }) => ({

        url: `/reviews/${reviewId}`,

        method: "DELETE",

      }),

      invalidatesTags: (result, error, { productId }) =>
        error
          ? []
          : [{ type: "Review", id: productId }],

    }),

  }),

});

export const {
  useGetProductReviewsQuery,
  useAddReviewMutation,
  useUpdateReviewMutation,
  useDeleteReviewMutation,
} = reviewApi;