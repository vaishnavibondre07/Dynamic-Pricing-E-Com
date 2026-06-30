import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },

    comment: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1000,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// One user can review one product only once
reviewSchema.index(
  { product: 1, user: 1 },
  { unique: true }
);

// Fetch reviews of a product efficiently
reviewSchema.index({ product: 1, createdAt: -1 });

// Fetch reviews sorted by rating
reviewSchema.index({ product: 1, rating: -1 });

// Filter active reviews
reviewSchema.index({ isActive: 1 });

const Review = mongoose.model("Review", reviewSchema);

export default Review;