import mongoose from "mongoose";
import Product from "../model/product.model.js"

export const getProducts = async (req, res) => {
  try {
    const { page = 1, limit = 20, search, category, brand, sort, minPrice, maxPrice} = req.query;

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(
      100,
      Math.max(1, parseInt(limit, 10) || 20)
      );

    const skip = (pageNum - 1) * limitNum;
    

    // 1. BUILD FILTER
    const filter = {
      isActive: true,
    };

    // SEARCH (title match)
    if (search) {

      const safeSearch = String(search)
        .trim()
        .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      filter.$or = [
        { title: { $regex: safeSearch, $options: "i" } },
        { description: { $regex: safeSearch, $options: "i" } },
        { tags: { $regex: safeSearch, $options: "i" } },
     ];
    }

    // CATEGORY FILTER
    if (category) {
      filter.category = category;
    }

    // BRAND FILTER
    if (brand) {
      filter.brand = brand;
    }

    // PRICE FILTER
    // PRICE FILTER
if (minPrice !== undefined || maxPrice !== undefined) {

    const min = minPrice !== undefined
        ? Number(minPrice)
        : undefined;

    const max = maxPrice !== undefined
        ? Number(maxPrice)
        : undefined;

    // Validate price values
    if (
        (min !== undefined && (!Number.isFinite(min) || min < 0)) ||
        (max !== undefined && (!Number.isFinite(max) || max < 0)) ||
        (min !== undefined && max !== undefined && min > max)
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid price range",
        });
    }

    filter.currentPrice = {};

    if (min !== undefined) {
        filter.currentPrice.$gte = min;
    }

    if (max !== undefined) {
        filter.currentPrice.$lte = max;
    }
}

    // 2. SORT LOGIC
    // 2. SORT LOGIC
let sortOption = { createdAt: -1, _id: -1 };

if (sort === "price_asc") {

    sortOption = { currentPrice: 1, _id: 1 };

} else if (sort === "price_desc") {

    sortOption = { currentPrice: -1, _id: -1 };

} else if (sort === "newest") {

    sortOption = { createdAt: -1, _id: -1 };

} else if (sort === "rating") {

    sortOption = { averageRating: -1, _id: -1 };

}

    // 3. TOTAL PRODUCTS (after filter)
    const totalProducts = await Product.countDocuments(filter);

    // 4. FETCH PRODUCTS
    const products = await Product.find(filter)
      .sort(sortOption)
      .skip(skip)
      .limit(limitNum)
      .lean();




    const totalPages = Math.ceil(totalProducts / limitNum);

    return res.status(200).json({
      success: true,
      message: "Products fetched successfully",
      products,
      pagination: {
        currentPage: pageNum,
        productsPerPage: limitNum,
        totalProducts,
        totalPages,
        hasNextPage: pageNum < totalPages,
        hasPreviousPage: pageNum > 1,
      },
    });
  } catch (error) {
    console.error(error)
    return res.status(500).json({
      success: false,
      message: "Internal Server Error"
    });
  }
};

export const getSingleProduct = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
         return res.status(400).json({
            success: false,
            message: "Invalid product ID"
         });
    }

    const product = await Product.findOne({
        _id : id,
        isActive : true
    }).lean();

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product fetched successfully",
      product,
    });
  } catch (error) {

    console.error(error)
    return res.status(500).json({
      success: false,
      message: "Internal Server Error"
    });
  }
};

export const addProduct = async (req, res) => {
  try {
    let {
      title,
      description,
      category,
      brand,
      sku,
      basePrice,
      currentPrice,
      discountPercentage,
      stock,
      images,
      tags,
      weight,
      dimensions,
      warrantyInformation,
      shippingInformation,
      minimumOrderQuantity,
      returnPolicy,
    } = req.body;

    // Normalize inputs
    if (sku) sku = sku.trim().toUpperCase();
    if (title) title = title.trim();
    if (description) description = description.trim();

    // Required validation
    if (
      !title ||
      !description ||
      !category ||
      !sku ||
      basePrice == null ||
      currentPrice == null ||
      stock == null ||
      !Array.isArray(images) ||
      images.length === 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields.",
      });
    }

    // Type validation
    if (
      Number.isNaN(Number(basePrice)) ||
      Number.isNaN(Number(currentPrice)) ||
      Number.isNaN(Number(stock))
    ) {
      return res.status(400).json({
        success: false,
        message: "Price and stock must be valid numbers",
      });
    }

    // Check SKU uniqueness
    const existingProduct = await Product.findOne({ sku });

    if (existingProduct) {
      return res.status(409).json({
        success: false,
        message: "Product with this SKU already exists.",
      });
    }

    // Create product
    const product = await Product.create({
      title,
      description,
      category,
      brand,
      sku,
      basePrice,
      currentPrice,
      discountPercentage: discountPercentage || 0,
      stock,
      images,
      tags: tags || [],
      weight,
      dimensions,
      warrantyInformation,
      shippingInformation,
      minimumOrderQuantity,
      returnPolicy,
    });

    return res.status(201).json({
      success: true,
      message: "Product added successfully.",
      product,
    });
  } catch (error) {
    console.error("Add Product Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const updateProduct = async (req, res) => {
    try {
        
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product ID",
            });
        }

        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }

         // Update only fields that are sent in request body
        const updatableFields = [
            "title",
            "description",
            "category",
            "brand",
            "basePrice",
            "currentPrice",
            "discountPercentage",
            "stock",
            "tags",
            "weight",
            "dimensions",
            "warrantyInformation",
            "shippingInformation",
            "availabilityStatus",
            "minimumOrderQuantity",
            "returnPolicy",
            "isActive",
        ];

        updatableFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                product[field] = req.body[field];
            }
        });

        const updatedProduct = await product.save();

        return res.status(200).json({
            success: true,
            message: "Product updated successfully",
            product: updatedProduct,
        });

    } catch (error) {
        console.error(error)
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

export const deleteProduct = async (req, res) => {
      try {
          const { id } = req.params;

          if (!mongoose.Types.ObjectId.isValid(id)) {
              return res.status(400).json({
                  success: false,
                  message: "Invalid product ID",
              });
          }

          const product = await Product.findOne({
                _id: id,
                isActive: true,
          });

          if (!product) {
              return res.status(404).json({
                  success: false,
                  message: "Product not found",
              });
          }

          // Soft delete
          product.isActive = false;
          await product.save();

          return res.status(200).json({
              success: true,
              message: "Product deleted successfully (soft delete)",
          });

      }  catch (error) {

            console.error(error)
                return res.status(500).json({
                    success: false,
                    message: "Internal Server Error"
                 });
      }
};