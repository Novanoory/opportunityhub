import { NextResponse } from "next/server";
import { getCurrentUser, getPublicUser } from "@/lib/auth";
import connectToDatabase from "@/lib/mongodb";
import User from "@/models/User";

export const runtime = "nodejs";

export async function GET() {
  try {
    const tokenUser = await getCurrentUser();
    if (!tokenUser) return NextResponse.json({ error: "You are not authenticated." }, { status: 401 });
    await connectToDatabase();
    const user = await User.findById(tokenUser.userId);
    if (!user) return NextResponse.json({ error: "User not found." }, { status: 401 });
    return NextResponse.json({ user: getPublicUser(user) });
  } catch (error) {
    console.error("Current user error:", error);
    return NextResponse.json({ error: "Unable to get the current user." }, { status: 500 });
  }
}
