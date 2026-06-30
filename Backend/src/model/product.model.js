import mongoose from "mongoose";

const imageSchema = new mongoose.Schema(
  {
    url: {
      type: String,
      required: true,
      trim: true,
    },
    public_id: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 150,
    },

    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 3000,
    },

    category: {
      type: String,
      required: true,
      trim: true,
    },

    brand: {
      type: String,
      trim: true,
      default: "",
    },

    sku: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },

    basePrice: {
      type: Number,
      required: true,
      min: 1,
    },

    currentPrice: {
      type: Number,
      required: true,
      min: 1,
    },

    discountPercentage: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    stock: {
      type: Number,
      required: true,
      min: 0,
    },

    images: {
      type: [imageSchema],
      validate: {
        validator: (images) => images.length > 0,
        message: "At least one image is required.",
      },
    },

    tags: [
      {
        type: String,
        trim: true,
      },
    ],

    weight: {
      type: Number,
      min: 0,
    },

    dimensions: {
      width: Number,
      height: Number,
      depth: Number,
    },

    warrantyInformation: {
      type: String,
      trim: true,
      default: "",
    },

    shippingInformation: {
      type: String,
      trim: true,
      default: "",
    },

    availabilityStatus: {
      type: String,
      enum: [
        "In Stock",
        "Low Stock",
        "Out of Stock",
        "Discontinued",
      ],
      default: "In Stock",
    },

    minimumOrderQuantity: {
      type: Number,
      default: 1,
      min: 1,
    },

    returnPolicy: {
      type: String,
      trim: true,
      default: "",
    },

    averageRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },

    totalReviews: {
      type: Number,
      default: 0,
    },

    totalSales: {
      type: Number,
      default: 0,
    },

    totalViews: {
      type: Number,
      default: 0,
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

// Indexes
productSchema.index({ isActive: 1, category: 1 });
productSchema.index({ isActive: 1, brand: 1 });
productSchema.index({ isActive: 1, currentPrice: 1 });
productSchema.index({ isActive: 1, createdAt: -1 });

const Product = mongoose.model("Product", productSchema);

export default Product;