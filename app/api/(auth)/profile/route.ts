
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getuserFromAccessToken } from "@/lib/auth";

export async function GET() {
    try {
        const decoded = await getuserFromAccessToken();

        if (!decoded) {
            return NextResponse.json(
                { message: "Unauthorized. Please login." },
                { status: 401 }
            );
        }

        const user = await prisma.student.findUnique({
            where: {
                id: decoded.userId
            },
            select: {
                id: true,
                name: true,
                email: true,
                address: true,
                role: true
            }
        });

        if (!user) {
            return NextResponse.json(
                { message: "User not found" },
                { status: 404 }
            );
        }

        return NextResponse.json(
            {
                message: "Profile fetched successfully",
                user
            },
            { status: 200 }
        );

    } catch (error) {
        console.error("Profile API error:", error);

        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}
