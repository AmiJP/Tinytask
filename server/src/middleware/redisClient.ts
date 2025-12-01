import { createClient } from "redis";
import logger from "../utils/logger";


const redisClient = createClient({
  url: process.env.REDIS_URL || "redis://localhost:6379",
});

redisClient.on("connect", () => logger.info("✅ Connected to Redis"));
redisClient.on("error", (err) => logger.error("❌ Redis error", { error: err.message }));

(async () => {
  await redisClient.connect();
})();

export default redisClient;
