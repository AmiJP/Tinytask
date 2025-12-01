import { PrismaClient } from "@prisma/client";
import { randomUUID } from "crypto";
import { TokenCache } from "../cache/tokenCache";
const prisma = new PrismaClient();

export async function generateShareLink(userId: string) {
  try {
    const token = randomUUID();


    const user = await prisma.user.update({
      where: { id: userId },
      data: { shareToken: token },
    });
   
    const link = `http://localhost:5000/share/${token}`;
    return { message: "Share link created", link, success: true };
  } catch (error) {
    console.error("Error generating share link:", error);
    return { message: "Error generating share link", error, success: false };
  }
}
