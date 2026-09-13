import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import connectToDatabase from "@/lib/mongodb";
import Bookmark from "@/models/Bookmark";
import Opportunity from "@/models/Opportunity";

export const runtime = "nodejs";
export async function POST(request, { params }) {
  try {
    const user = await getCurrentUser(); if (!user) return NextResponse.json({ error: "You must be logged in." }, { status: 401 });
    const { opportunityId } = await params; if (!mongoose.Types.ObjectId.isValid(opportunityId)) return NextResponse.json({ error: "Opportunity not found." }, { status: 404 });
    await connectToDatabase(); if (!await Opportunity.exists({ _id: opportunityId })) return NextResponse.json({ error: "Opportunity not found." }, { status: 404 });
    const bookmark = await Bookmark.create({ user: user.userId, opportunity: opportunityId });
    return NextResponse.json({ bookmark }, { status: 201 });
  } catch (error) { if (error.code === 11000) return NextResponse.json({ error: "This opportunity is already bookmarked." }, { status: 409 }); console.error("Create bookmark error:", error); return NextResponse.json({ error: "Unable to save bookmark." }, { status: 500 }); }
}
export async function DELETE(request, { params }) {
  try { const user = await getCurrentUser(); if (!user) return NextResponse.json({ error: "You must be logged in." }, { status: 401 }); const { opportunityId } = await params; if (!mongoose.Types.ObjectId.isValid(opportunityId)) return NextResponse.json({ error: "Bookmark not found." }, { status: 404 }); await connectToDatabase(); const bookmark = await Bookmark.findOneAndDelete({ user: user.userId, opportunity: opportunityId }); if (!bookmark) return NextResponse.json({ error: "Bookmark not found." }, { status: 404 }); return NextResponse.json({ message: "Bookmark removed." }); } catch (error) { console.error("Remove bookmark error:", error); return NextResponse.json({ error: "Unable to remove bookmark." }, { status: 500 }); }
}
