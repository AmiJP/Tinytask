import { PrismaClient } from "@prisma/client";
import { TaskCache } from "../cache/taskCache";
import { TokenCache } from "../cache/tokenCache";
const prisma = new PrismaClient();

export async function addTask(
  userId: string,
  title: string,
  notes: string,
  status: "TODO" | "DONE"
) {
  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new Error("User not found");
    }

    const newTask = await prisma.task.create({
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

    return {
      message: "Task added successfully",
      data: newTask,
    };
  } catch (error) {
    console.error("Error adding task:", error);
    return {
      message: "Error adding task",
      error: (error as Error).message,
    };
  }
}
