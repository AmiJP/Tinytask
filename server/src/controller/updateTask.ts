import { PrismaClient } from "@prisma/client";
import { TaskCache } from "../cache/taskCache";
import { TokenCache } from "../cache/tokenCache";

const prisma = new PrismaClient();

export async function updateTask(userId: any, taskId: any, title: any, notes: any, status: any) {
    const user = await prisma.user.findUnique({
        where: {
            id: userId
        }
    })

    if (!user) {
        return { message: "User not found" };
    }

    const updatedTask = await prisma.task.update({
        where: {
            id: taskId,
        },
        data: {
            title,
            notes,
            status,
            user: {
                connect: { id: userId },
            },
        },
    });
    await TaskCache.invalidate(userId);
      await TokenCache.invalidate(`${user.shareToken}:tasks`);
    
return updatedTask
}