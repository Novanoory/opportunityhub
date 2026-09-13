import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { COOKIE_NAME, createToken, getCookieOptions, getPublicUser } from "@/lib/auth";
import connectToDatabase from "@/lib/mongodb";
import User from "@/models/User";
import { validateLogin } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const data = await request.json();
    const error = validateLogin(data);
    if (error) return NextResponse.json({ error }, { status: 400 });
    await connectToDatabase();
    const user = await User.findOne({ email: data.email.toLowerCase().trim() }).select("+password");
    if (!user || !(await bcrypt.compare(data.password, user.password))) return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    const response = NextResponse.json({ user: getPublicUser(user) });
    response.cookies.set(COOKIE_NAME, createToken(user), getCookieOptions());
    return response;
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ error: "Unable to sign in." }, { status: 500 });
  }
}
