import mongoose from "mongoose";
import dotenv from "dotenv";

import Product from "../model/product.model.js";
import User from "../model/user.model.js";
import Review from "../model/review.model.js";
import updateProductRating from "../utils/updateProductRating.js";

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

const seedReviews = async () => {
  try {
    await connectDB();

    console.log("🚀 Fetching products from DummyJSON...");

    const response = await fetch(
      "https://dummyjson.com/products?limit=200"
    );
    const data = await response.json();

    const products = data.products;

    let reviewsCreated = 0;
    let reviewsSkipped = 0;

    for (const product of products) {
      try {
        // Find product in DB using SKU
        const dbProduct = await Product.findOne({
          sku: product.sku,
        });

        if (!dbProduct) {
          console.log(`⏩ Product not found: ${product.title}`);
          continue;
        }

        if (!product.reviews || product.reviews.length === 0) continue;

        for (const r of product.reviews) {
          try {
            // Find user
            const user = await User.findOne({
              email: r.reviewerEmail,
            });

            if (!user) {
              console.log(`⏩ User not found: ${r.reviewerEmail}`);
              reviewsSkipped++;
              continue;
            }

            // Check duplicate review
            const existing = await Review.findOne({
              product: dbProduct._id,
              user: user._id,
            });

            if (existing) {
              reviewsSkipped++;
              continue;
            }

            // Create review
            await Review.create({
              product: dbProduct._id,
              user: user._id,
              rating: r.rating,
              comment: r.comment,
              isActive: true,
              createdAt: r.date,
              updatedAt: r.date,
            });

            reviewsCreated++;
            console.log(
              `⭐ Review Added: ${user.name} → ${dbProduct.title}`
            );
          } catch (err) {
            console.error("❌ Review Error:", err.message);
          }
        }

        // update rating after each product
        await updateProductRating(dbProduct._id);
      } catch (err) {
        console.error(`❌ Product Error: ${product.title}`);
      }
    }

    console.log("\n==============================");
    console.log("🎉 Review Seeding Completed");
    console.log("==============================");
    console.log(`⭐ Reviews Created : ${reviewsCreated}`);
    console.log(`⏩ Reviews Skipped : ${reviewsSkipped}`);
  } catch (error) {
    console.error(error);
  } finally {
    await mongoose.disconnect();
    console.log("🔌 MongoDB Disconnected");
  }
};

seedReviews();


// import mongoose from "mongoose";
// import dotenv from "dotenv";
// import bcrypt from "bcrypt";

// import User from "../model/user.model.js";

// dotenv.config();

// const connectDB = async () => {
//   try {
//     await mongoose.connect(process.env.MONGO_URI);
//     console.log("✅ MongoDB Connected");
//   } catch (error) {
//     console.error("❌ MongoDB Connection Error:", error);
//     process.exit(1);
//   }
// };

// const generateUsername = async (name) => {
//   const baseUsername = name
//     .toLowerCase()
//     .replace(/[^a-z0-9]/g, "");

//   let username = baseUsername;
//   let counter = 1;

//   while (await User.findOne({ username })) {
//     username = `${baseUsername}${counter}`;
//     counter++;
//   }

//   return username;
// };

// const seedUsers = async () => {
//   try {
//     await connectDB();

//     console.log("🚀 Fetching Products...");

//     const response = await fetch("https://dummyjson.com/products?limit=200");
//     const data = await response.json();

//     const products = data.products;

//     const password = await bcrypt.hash("Test@123", 10);

//     let usersAdded = 0;
//     let usersSkipped = 0;

//     for (const product of products) {
//       if (!product.reviews?.length) continue;

//       for (const review of product.reviews) {
//         try {
//           const existingUser = await User.findOne({
//             email: review.reviewerEmail,
//           });

//           if (existingUser) {
//             usersSkipped++;
//             continue;
//           }

//           const username = await generateUsername(review.reviewerName);

//           await User.create({
//             name: review.reviewerName,
//             username,
//             email: review.reviewerEmail,
//             password,
//             verified: true,
//             role: "user",
//           });

//           usersAdded++;

//           console.log(`✅ User Added : ${review.reviewerName}`);
//         } catch (error) {
//           console.error(
//             `❌ Failed User : ${review.reviewerEmail}`,
//             error.message
//           );
//         }
//       }
//     }

//     console.log("\n==============================");
//     console.log("🎉 User Seeding Completed");
//     console.log("==============================");
//     console.log(`✅ Users Added   : ${usersAdded}`);
//     console.log(`⏩ Users Skipped : ${usersSkipped}`);
//   } catch (error) {
//     console.error(error);
//   } finally {
//     await mongoose.disconnect();
//     console.log("🔌 MongoDB Disconnected");
//   }
// };

// seedUsers();