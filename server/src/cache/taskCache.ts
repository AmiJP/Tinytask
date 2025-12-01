import redisClient from "../middleware/redisClient";
import logger from "../utils/logger";


export class TaskCache {
    private static getKey(userId: string): string {
        return `tasks:${userId}`;
    }

    static async get(userId: string): Promise<any[] | null> {
        const cacheKey = this.getKey(userId);
        try {
            const cachedData = await redisClient.get(cacheKey);
            if (cachedData) {
                logger.info(`Cache hit for tasks of user ${userId}`);
                return JSON.parse(cachedData);
            }
            logger.info(`Cache miss for tasks of user ${userId}`);
            return null;
        } catch (error) {
            logger.error(`Error retrieving tasks from cache for user ${userId}: ${error}`);
            return null;
        }
    }

    static async set(userId: string, data: any, ttlSeconds = 300): Promise<void> {
        const cacheKey = this.getKey(userId);
        try {
            await redisClient.setEx(cacheKey, ttlSeconds, JSON.stringify(data));
            logger.info(`Tasks cached for user ${userId} with TTL of ${ttlSeconds} seconds`);
        } catch (error) {
            logger.error(`Error setting tasks cache for user ${userId}: ${error}`);
        }
    }

    static async invalidate(userId: string): Promise<void> {
        const cacheKey = this.getKey(userId);
        try {
            await redisClient.del(cacheKey);
            logger.info(`Tasks cache invalidated for user ${userId}`);
        } catch (error) {
            logger.error(`Error invalidating tasks cache for user ${userId}: ${error}`);
        }
    }
}

