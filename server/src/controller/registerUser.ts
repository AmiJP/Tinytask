import pkg from "@prisma/client";
import bcrypt from "bcrypt"
import { success } from "zod";
const { PrismaClient } = pkg;


const prisma = new PrismaClient();

export async function registerUser(name: string, email: string, password: string) {
    try {
        const existingUser = await prisma.user.findUnique({
            where: { email }
        });
        if (existingUser) {
           return {
            message: "User already exists",
            success: false
        }
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword
            }
        });

        return {
            message: "User registered successfully",
            data: { id: user.id, name: user.name, email: user.email }
        };
    } catch (error) {
        console.error("Error registering user:", error);
        return {
            message: "Error registering user", error: (error as Error).message
        }
    };
}

