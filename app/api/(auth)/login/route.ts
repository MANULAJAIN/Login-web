import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { loginUser } from "@/lib/auth";

export async function POST(req: NextRequest) {

    console.log("login request received")
    try {
        const body = await req.json();
        const { email, password } = body;

        if (!email || !password) {
            return NextResponse.json(
                { message: "Email and password are required" },
                { status: 400 }
            );
        }

        const normalizedEmail = email.trim();
        console.log("Normalized email:", normalizedEmail);

        const allStudents = await prisma.student.findMany({
            select: {
                id: true,
                email: true
            }
        });

        console.log("STUDENTS IN DATABASE:", allStudents);
        console.log("EMAIL RECEIVED:", normalizedEmail);

        const user = await prisma.student.findUnique({
            where: { email: normalizedEmail },
        });
        console.log("User found:", !!user);
        if (!user) {

            console.log("LOGIN DEBUG: User not found");
            return NextResponse.json(
                { message: "Invalid email or password" },
                { status: 401 }
            );
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        console.log("Password valid:", isPasswordValid);


        if (!isPasswordValid) {

            console.log("LOGIN DEBUG: Password mismatch");
            return NextResponse.json(
                { message: "Invalid email or password" },
                { status: 401 }
            );
        }

        await loginUser(user.id);
        console.log("Email received:", !!normalizedEmail);
        console.log("User found:", !!user);

        return NextResponse.json(
            {
                message: "Login successful",
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    address: user.address
                }
            },
            { status: 200 }
        );

    }

    catch (error) {
        console.error("Error during login:", error);
        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}

export async function GET(req: NextRequest) {
    try {
        const users = await prisma.student.findMany();
        return NextResponse.json(users, { status: 200 });
    }
    catch (error) {
        console.error("Error fetching users:", error);
        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
};