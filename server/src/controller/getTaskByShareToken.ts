import { PrismaClient } from "@prisma/client";
import { TokenCache } from "../cache/tokenCache";

const prisma = new PrismaClient();

export async function getSharedTasks(token: string) {
  try {
 const cacheFromRedis = await TokenCache.get(`${token}:tasks`);
 console.log("Cache from Redis++++++++:", cacheFromRedis);
    if (cacheFromRedis) {
      return {
        message: "Shared tasks fetched successfully (from cache)",
        data: JSON.parse(cacheFromRedis.toString()).task,
        success: true,
      };
    }

    const user = await prisma.user.findUnique({
      where: { shareToken: token },
      include: {
        task: true,
      },
    })
   
    if (!user) {
      return { message: "Invalid or expired share link", success: false };
    }
      await TokenCache.set(`${token}:tasks`, JSON.stringify(user), 600);
    return {
      message: "Shared tasks fetched successfully",
      data: user.task,
      success: true,
    }
  } catch (error) {
    console.error("Error fetching shared tasks:", error);
    return { message: "Error fetching shared tasks", error, success: false };
  }
}
