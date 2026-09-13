import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { COOKIE_NAME, createToken, getCookieOptions, getPublicUser } from "@/lib/auth";
import connectToDatabase from "@/lib/mongodb";
import User from "@/models/User";
import { validateRegistration } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const data = await request.json();
    const error = validateRegistration(data);
    if (error) return NextResponse.json({ error }, { status: 400 });
    await connectToDatabase();
    const email = data.email.toLowerCase().trim();
    if (await User.findOne({ email })) return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });
    const password = await bcrypt.hash(data.password, 12);
    const user = await User.create({ name: data.name.trim(), email, password });
    const response = NextResponse.json({ user: getPublicUser(user) }, { status: 201 });
    response.cookies.set(COOKIE_NAME, createToken(user), getCookieOptions());
    return response;
  } catch (error) {
    console.error("Registration failed:", {
      name: error.name,
      message: error.message,
      code: error.code,
    });
    return NextResponse.json({ error: "Unable to create your account." }, { status: 500 });
  }
}
