import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export async function getTask(userId:any,taskId:any) {

    const user = await prisma.user.findUnique({
        where: {
            id: userId
        }
    }) 

     if (!user) {
      return { message: "User not found" };
    }

    const getTask = await prisma.task.findUnique({
        where: {
            id: taskId
        }
    })

    if(!getTask) {
        return ({messgae: "Task not found"})
    }

    return getTask
}