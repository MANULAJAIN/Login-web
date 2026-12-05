import { NextResponse } from "next/server";
import { refreshAccessToken } from "@/lib/auth";

export async function POST() {

    const user = await refreshAccessToken()

    if (!user) {
        return NextResponse.json(
            { message: "Invalid or expired refresh token" },
            { status: 401 }
        )
    }

    return NextResponse.json(
        { message: "Access token refreshed", user },
        { status: 200 }
    )
}