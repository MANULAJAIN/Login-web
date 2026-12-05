
import { cookies } from "next/headers";
import jwt, { JwtPayload } from "jsonwebtoken";


const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;
const JWT_ACCESS_SECRET = process.env.JWT_ACCESS_SECRET;


if (!JWT_REFRESH_SECRET || !JWT_ACCESS_SECRET) {
    throw new Error("JWT_REFRESH_SECRET is not defined");
}

export function generateAccessToken(userId: string, role: string) {
    return jwt.sign(
        { userId, role },
        JWT_ACCESS_SECRET!,
        { expiresIn: "2m" }
    )
}

export function generateRefreshToken(userId: string, role: string) {
    return jwt.sign(
        { userId, role },
        JWT_REFRESH_SECRET!,
        { expiresIn: "2d" }
    )
}

export async function loginUser(userId: string, role: string) {

    const accessToken = generateAccessToken(userId, role);
    const refreshToken = generateRefreshToken(userId, role);

    const cookieStore = await cookies();

    cookieStore.set("accessToken", accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 2
    });

    cookieStore.set("refreshToken", refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 2
    });
}

export async function getuserFromAccessToken() {

    const cookieStore = await cookies();
    const accesstoken = cookieStore.get("accessToken")?.value;

    if (!accesstoken) return null;

    try {
        const decoded = jwt.verify(accesstoken, JWT_ACCESS_SECRET!);

        if (
            typeof decoded === "string" ||
            typeof decoded.userId !== "string" ||
            typeof decoded.role !== "string"
        ) { return null }

        return decoded as JwtPayload & {
            userId: string;
            role: string;
        }
    }
    catch {
        return null;
    }
}

export async function refreshAccessToken() {

    const cookieStore = await cookies();
    const refreshtoken = cookieStore.get("refreshToken")?.value;

    if (!refreshtoken) return null;

    try {
        const decoded = jwt.verify(refreshtoken, JWT_REFRESH_SECRET!);

        if (
            typeof decoded === "string" ||
            typeof decoded.userId !== "string" ||
            typeof decoded.role !== "string"
        ) { return null }

        const newAccessToken = generateAccessToken(
            decoded.userId,
            decoded.role
        )

        cookieStore.set("accessToken", newAccessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 2
        })

        return decoded as JwtPayload & {
            userId: string;
            role: string;
        }
    }
    catch {
        return null;
    }
}


// Delete cookie
export async function logoutUser() {

    const cookieStore = await cookies();

    cookieStore.delete("accessToken");
    cookieStore.delete("refreshToken");
}


