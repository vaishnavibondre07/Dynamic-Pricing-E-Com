import mongoose from "mongoose";
import Product from "../model/product.model.js";
import Review from "../model/review.model.js";
import updateProductRating from "../utils/updateProductRating.js";


// ================= ADD REVIEW =================

export const addReview = async (req, res) => {
  try {

    const { productId } = req.params;
    const { rating, comment } = req.body;
    const userId = req.user.id;

    // Validate product ID
    if (!mongoose.isValidObjectId(productId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product id.",
      });
    }

    // Validate rating
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: "Rating must be an integer between 1 and 5.",
      });
    }

    // Validate comment
    if (
      typeof comment !== "string" ||
      !comment.trim() ||
      comment.trim().length > 1000
    ) {
      return res.status(400).json({
        success: false,
        message: "Comment must contain 1 to 1000 characters.",
      });
    }

    // Check product availability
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

    // Update product average rating
    await updateProductRating(productId);

    const populatedReview = await Review.findById(review._id)
      .populate("user", "name profileImage");

    return res.status(201).json({
      success: true,
      message: "Review added successfully.",
      review: populatedReview,
    });

  } catch (error) {

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "You have already reviewed this product.",
      });
    }

    console.error("Add Review Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};


// ================= GET PRODUCT REVIEWS =================

export const getProductReviews = async (req, res) => {
  try {

    const { productId } = req.params;

    // Validate product ID
    if (!mongoose.isValidObjectId(productId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product id.",
      });
    }

    // Pagination
    const page = Math.max(
      parseInt(req.query.page, 10) || 1,
      1
    );

    const limit = Math.min(
      Math.max(parseInt(req.query.limit, 10) || 5, 1),
      50
    );

    const skip = (page - 1) * limit;

    // Check product
    const product = await Product.findOne({
      _id: productId,
      isActive: true,
    }).select("_id averageRating");

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    const filter = {
      product: new mongoose.Types.ObjectId(productId),
      isActive: true,
    };

    // Execute independent database queries concurrently
    const [totalReviews, reviews, ratingStats] =
      await Promise.all([

        // Count all active reviews
        Review.countDocuments(filter),

        // Fetch paginated reviews
        Review.find(filter)
          .populate("user", "name profileImage")
          .sort({ createdAt: -1, _id: -1 })
          .skip(skip)
          .limit(limit)
          .lean(),

        // Calculate rating distribution
        Review.aggregate([
          {
            $match: filter,
          },
          {
            $group: {
              _id: "$rating",
              count: { $sum: 1 },
            },
          },
        ]),

      ]);

    // Format rating distribution
    const ratingDistribution = [5, 4, 3, 2, 1].map(
      (rating) => {

        const count =
          ratingStats.find((item) => item._id === rating)
            ?.count || 0;

        return {
          rating,
          count,
          percentage:
            totalReviews > 0
              ? Math.round((count / totalReviews) * 100)
              : 0,
        };

      }
    );

    return res.status(200).json({
      success: true,
      currentPage: page,
      totalPages: Math.ceil(totalReviews / limit),
      totalReviews,
      averageRating: product.averageRating ?? 0,
      ratingDistribution,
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


// ================= UPDATE REVIEW =================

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

    // At least one field is required
    if (rating === undefined && comment === undefined) {
      return res.status(400).json({
        success: false,
        message: "Provide rating or comment to update.",
      });
    }

    // Validate rating
    if (
      rating !== undefined &&
      (!Number.isInteger(rating) || rating < 1 || rating > 5)
    ) {
      return res.status(400).json({
        success: false,
        message: "Rating must be an integer between 1 and 5.",
      });
    }

    // Validate comment
    if (
      comment !== undefined &&
      (
        typeof comment !== "string" ||
        !comment.trim() ||
        comment.trim().length > 1000
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Comment must contain 1 to 1000 characters.",
      });
    }

    // Only the review owner can update it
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

    if (rating !== undefined) {
      review.rating = rating;
    }

    if (comment !== undefined) {
      review.comment = comment.trim();
    }

    await review.save();

    await updateProductRating(review.product);

    const updatedReview = await Review.findById(review._id)
      .populate("user", "name profileImage");

    return res.status(200).json({
      success: true,
      message: "Review updated successfully.",
      review: updatedReview,
    });

  } catch (error) {

    console.error("Update Review Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};


// ================= DELETE REVIEW =================

export const deleteReview = async (req, res) => {
  try {

    const { reviewId } = req.params;

    if (!mongoose.isValidObjectId(reviewId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid review id.",
      });
    }

    // Only the review owner can delete it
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

    // Soft delete
    review.isActive = false;

    await review.save();

    await updateProductRating(review.product);

    return res.status(200).json({
      success: true,
      message: "Review deleted successfully.",
    });

  } catch (error) {

    console.error("Delete Review Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

