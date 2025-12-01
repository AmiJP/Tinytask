import { PrismaClient } from "@prisma/client";
import { TaskCache } from "../cache/taskCache";
import { TokenCache } from "../cache/tokenCache";
const prisma = new PrismaClient();

export async function deleteTask(userId: string, taskId: string) {
  try {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      return { message: "User not found" };
    }

    const deleted = await prisma.task.deleteMany({
      where: { id: taskId,userId:userId },
    });

     await TaskCache.invalidate(userId);
       await TokenCache.invalidate(`${user.shareToken}:tasks`);
  
    if(deleted.count == 0) {
        return {message: "Task not found"}
    }
   
    return { message: "Task deleted successfully" };
  } catch (error) {
    console.error("Error deleting task:", error);
    return {
      message: "Error deleting task",
      error: (error as Error).message,
    };
  }
}
