import dotenv from "dotenv";

dotenv.config();

if (!process.env.PORT) {
    console.error("Error: PORT environment variable is not defined.");
    process.exit(1);
}

if (!process.env.MONGO_URI) {
    console.error("Error: MONGO_URI environment variable is not defined.");
    process.exit(1);
}

const config = {
    PORT: process.env.PORT || 3000,
    MONGO_URI: process.env.MONGO_URI
}

export default config;