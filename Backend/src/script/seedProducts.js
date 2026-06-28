import mongoose from "mongoose";
import dotenv from "dotenv";

import Product from "../model/product.model.js";
import { uploadFile } from "../utils/uploadImage.js";

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected");
  } catch (error) {
    console.error("❌ MongoDB Connection Error:", error);
    process.exit(1);
  }
};

const seedProducts = async () => {
  try {
    await connectDB();

    console.log("🚀 Fetching products...");

    const response = await fetch("https://dummyjson.com/products?limit=200");
    const data = await response.json();

    const products = data.products;

    console.log(`📦 Found ${products.length} products`);

    for (const product of products) {
      try {
        // Skip duplicate products
        const existingProduct = await Product.findOne({
          sku: product.sku,
        });

        if (existingProduct) {
          console.log(`⏩ Skipping ${product.title} (Already Exists)`);
          continue;
        }

        console.log(`⬆️ Uploading ${product.title}...`);

        const uploadedImages = [];

        for (const imageUrl of product.images) {
          try {
            const imageResponse = await fetch(imageUrl);

            const arrayBuffer = await imageResponse.arrayBuffer();

            const buffer = Buffer.from(arrayBuffer);

            const uploadedImage = await uploadFile(buffer);

            uploadedImages.push(uploadedImage);
          } catch (error) {
            console.log(`❌ Failed Image: ${imageUrl}`);
          }
        }

        await Product.create({
          title: product.title,
          description: product.description,
          category: product.category,
          brand: product.brand,
          sku: product.sku,

          basePrice: product.price,
          currentPrice: product.price,

          discountPercentage: product.discountPercentage,

          stock: product.stock,

          images: uploadedImages,

          tags: product.tags,

          weight: product.weight,

          dimensions: {
            width: product.dimensions?.width,
            height: product.dimensions?.height,
            depth: product.dimensions?.depth,
          },

          warrantyInformation: product.warrantyInformation,

          shippingInformation: product.shippingInformation,

          availabilityStatus: product.availabilityStatus,

          minimumOrderQuantity: product.minimumOrderQuantity,

          returnPolicy: product.returnPolicy,

          averageRating: 0,

          totalReviews: 0,

          totalSales: 0,

          totalViews: 0,

          isActive: true,
        });

        console.log(`✅ ${product.title} Added`);
      } catch (error) {
        console.error(`❌ Failed Product: ${product.title}`);
      }
    }

    console.log("🎉 All Products Imported Successfully!");
  } catch (error) {
    console.error(error);
  } finally {
    await mongoose.disconnect();
    console.log("🔌 MongoDB Disconnected");
  }
};

seedProducts();