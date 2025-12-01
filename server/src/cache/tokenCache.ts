
import redisClient from "../middleware/redisClient";
import logger from "../utils/logger";

export class TokenCache {
  private static getKey(token: string): string {
    return `shareToken:${token}`;
  }


  static async set(token: string, userId: string, ttlSeconds = 600) {
    const key = this.getKey(token);
    try {
      await redisClient.setEx(key, ttlSeconds, userId);
      logger.info("Cached share token", { token, userId });
    } catch (error) {
      logger.error("Error caching share token", {
        token,
        error: (error as Error).message,
      });
    }
  }

  static async get(token: string): Promise<string | null> {
    const key = this.getKey(token);
    try {
      const userId = await redisClient.get(key);
      console.log("Fetched from cache:", userId);
      if (userId) {
        logger.info("Cache hit for share token", { token });
        return userId;
      }
      logger.info("Cache miss for share token", { token });
      return null;
    } catch (error) {
      logger.error("Error fetching share token", {
        token,
        error: (error as Error).message,
      });
      return null;
    }
  }

  static async invalidate(token: string) {
    const key = this.getKey(token);
    try {
      await redisClient.del(key);
      logger.info("Invalidated share token", { token });
    } catch (error) {
      logger.error("Error invalidating share token", {
        token,
        error: (error as Error).message,
      });
    }
  }
}
