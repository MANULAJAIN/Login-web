
import { cookies } from "next/headers";
import jwt, { JwtPayload } from "jsonwebtoken";


const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is not defined");
}

// Generate JWT and set cookie
export async function loginUser(userId: string, role: string) {

    const token = jwt.sign(
        { userId, role },
        JWT_SECRET!,
        { expiresIn: "7d" }
    );

    const cookieStore = await cookies();

    cookieStore.set("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7
    });
}

// Get cookie and verify JWT
export async function getUserFromCookie() {

    const cookieStore = await cookies();

    const token = cookieStore.get("token")?.value;

    if (!token) {
        return null;
    }

    try {
        const decoded = jwt.verify(
            token,
            JWT_SECRET!
        );

        if (
            typeof decoded === "string" ||
            typeof decoded.userId !== "string"
        ) {
            return null;
        }

        return decoded as JwtPayload & {
            userId: string;
        };

    } catch {
        return null;
    }
}

// Delete cookie
export async function logoutUser() {

    const cookieStore = await cookies();

    cookieStore.delete("token");
}


export async function authorizeUser(requiredRole: string) {
    const user = await getUserFromCookie();

    if (!user) {
        return null;
    }

    if (user.role !== requiredRole) {
        return null;    
    }

    return user;
}