import mongoose from "mongoose";
import Product from "../models/product.model.js";
import Review from "../models/review.model.js";
import updateProductRating from "../utils/updateProductRating.js";

export const addReview = async (req, res) => {
  try {
    const { productId } = req.params;
    const { rating, comment } = req.body;
    const userId = req.user.id;

    if (!mongoose.isValidObjectId(productId)) {
            return res.status(400).json({
                 success: false,
                 message: "Invalid product id.",
            });
    }

    // Validate input
    if (rating === undefined || comment === undefined) {
           return res.status(400).json({
                success: false,
                message: "Rating and comment are required.",
             });
    }

    if (!comment?.trim()) {
        return res.status(400).json({
            success:false,
            message:"Comment is required."
        });
    }

    if (typeof rating !== "number" || rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: "Rating must be between 1 and 5.",
      });
    }

    // Check product
    const product = await Product.findOne({
      _id: productId,
      isActive: true,
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    // Check duplicate review
    const existingReview = await Review.findOne({
      product: productId,
      user: userId,
      isActive: true,
    });

    if (existingReview) {
      return res.status(409).json({
        success: false,
        message: "You have already reviewed this product.",
      });
    }

    // Create review
    const review = await Review.create({
      product: productId,
      user: userId,
      rating,
      comment: comment.trim(),
    });

    // Update product rating
    await updateProductRating(productId);

    const populatedReview = await Review.findById(review._id)
    .populate("user", "name email");

    return res.status(201).json({
      success: true,
      message: "Review added successfully.",
      review : populatedReview
    });

  } catch (error) {
    
    if (error.code === 11000) {
         return res.status(409).json({
            success: false,
            message: "You have already reviewed this product.",
         });
    }

    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

export const getProductReviews = async (req, res) => {
  try {
    const { productId } = req.params;

    // Validate Product ID
    if (!mongoose.isValidObjectId(productId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product id.",
      });
    }

    // Pagination
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(
      Math.max(parseInt(req.query.limit) || 10, 1),
      50
    );

    const skip = (page - 1) * limit;

    // Check if product exists
    const product = await Product.findOne({
      _id: productId,
      isActive: true,
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    // Count total reviews
    const totalReviews = await Review.countDocuments({
      product: productId,
      isActive: true,
    });

    // Fetch reviews
    const reviews = await Review.find({
      product: productId,
      isActive: true,
    })
      .populate("user", "name profileImage")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    return res.status(200).json({
      success: true,
      currentPage: page,
      totalPages: Math.ceil(totalReviews / limit),
      totalReviews,
      count: reviews.length,
      reviews,
    });

  } catch (error) {
    console.error("Get Product Reviews Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

export const updateReview = async (req, res) => {
    try {

        const { reviewId } = req.params;
        const { rating, comment } = req.body;

        if (!mongoose.isValidObjectId(reviewId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid review id.",
            });
        }

        // Validate input
        if (rating === undefined && comment === undefined) {
            return res.status(400).json({
                success: false,
                message: "Please provide rating or comment to update.",
            });
        }

        // Validate rating (only if provided)
        if (rating !== undefined) {
            if ( typeof rating !== "number" || rating < 1 ||rating > 5) {
                return res.status(400).json({
                    success: false,
                    message: "Rating must be an integer between 1 and 5.",
                });
            }
        }

        // Validate comment (only if provided)
        if (comment !== undefined && !comment.trim()) {
            return res.status(400).json({
                success: false,
                message: "Comment cannot be empty.",
            });
        }

        const review = await Review.findOne({
             _id: reviewId,
             user: req.user.id,
             isActive: true,
        });

        if (!review) {
            return res.status(404).json({
                success: false,
                message: "Review not found.",
            });
        }

        if (rating !== undefined) review.rating = rating;
        if (comment !== undefined) review.comment = comment;

        await review.save();

        await updateProductRating(review.product);

        const updatedReview = await Review.findById(review._id)
      .populate("user", "name");

        return res.status(200).json({
            success: true,
            message: "Review updated successfully.",
            review: updateReview
        });

    } catch (error) {
         
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal server error.",
        });
    }
};

export const deleteReview = async (req, res) => {
  try {
    const { reviewId } = req.params;

    if (!mongoose.isValidObjectId(reviewId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid review id.",
      });
    }

    const review = await Review.findOne({
      _id: reviewId,
      user: req.user.id,
      isActive: true,
    });

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Review not found.",
      });
    }

    review.isActive = false;

    await review.save();

    await updateProductRating(review.product);

    return res.status(200).json({
      success: true,
      message: "Review deleted successfully.",
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};