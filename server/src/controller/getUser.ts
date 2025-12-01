import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export async function getUser(userId: string) {
  try {
   
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
      },
    });
    console.log("Fetched user:", user);

    if (!user) {
      throw new Error("User not found");
    }

    return {
      message: "User fetched successfully",
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    };
  } catch (error: any) {
    console.error("Error fetching user:", error.message);
    return {
      message: "Error fetching user",
      error: error.message,
      success: false,
    };
  }
}
