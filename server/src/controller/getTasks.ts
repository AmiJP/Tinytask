import { PrismaClient } from "@prisma/client";
import { TaskCache } from "../cache/taskCache";
const prisma = new PrismaClient();

export async function getTasks(userId:any) {

    const cache = await TaskCache.get(userId);
    if (cache) {
        return {
            message: "Tasks fetched from cache",
            data: cache,
            success: true
        }
    }

    const user = await prisma.user.findUnique({
        where: {
            id: userId
        }
    }) 
 if (!user) {
      return { message: "User not found" };
    }

    const getTasks = await prisma.task.findMany({
        where: {
            userId
        }
    })
    await TaskCache.set(userId, getTasks);
    
    if(!getTasks) {
        return ({messgae: "Task not found"})
    }

   return { success: true, data: getTasks };
}