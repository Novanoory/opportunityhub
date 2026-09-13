import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import connectToDatabase from "@/lib/mongodb";
import Bookmark from "@/models/Bookmark";
import "@/models/Opportunity";

export const runtime = "nodejs";
export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "You must be logged in." }, { status: 401 });
    await connectToDatabase();
    const bookmarks = await Bookmark.find({ user: user.userId }).populate("opportunity").sort({ createdAt: -1 });
    return NextResponse.json({ bookmarks: bookmarks.filter((bookmark) => bookmark.opportunity) });
  } catch (error) { console.error("Get bookmarks error:", error); return NextResponse.json({ error: "Unable to load bookmarks." }, { status: 500 }); }
}
