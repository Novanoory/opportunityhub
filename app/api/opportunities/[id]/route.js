import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import connectToDatabase from "@/lib/mongodb";
import { validateOpportunity } from "@/lib/validation";
import Opportunity from "@/models/Opportunity";

export const runtime = "nodejs";

function isValidId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    if (!isValidId(id)) return NextResponse.json({ error: "Opportunity not found." }, { status: 404 });
    await connectToDatabase();
    const opportunity = await Opportunity.findById(id);
    if (!opportunity) return NextResponse.json({ error: "Opportunity not found." }, { status: 404 });
    return NextResponse.json({ opportunity });
  } catch (error) {
    console.error("Get opportunity error:", error);
    return NextResponse.json({ error: "Unable to load the opportunity." }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    if (!(await requireAdmin())) return NextResponse.json({ error: "Admin access is required." }, { status: 403 });
    const { id } = await params;
    if (!isValidId(id)) return NextResponse.json({ error: "Opportunity not found." }, { status: 404 });
    const data = await request.json();
    const error = validateOpportunity(data);
    if (error) return NextResponse.json({ error }, { status: 400 });
    await connectToDatabase();
    const opportunity = await Opportunity.findByIdAndUpdate(id, data, { new: true, runValidators: true });
    if (!opportunity) return NextResponse.json({ error: "Opportunity not found." }, { status: 404 });
    return NextResponse.json({ opportunity });
  } catch (error) {
    console.error("Update opportunity error:", error);
    return NextResponse.json({ error: "Unable to update the opportunity." }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    if (!(await requireAdmin())) return NextResponse.json({ error: "Admin access is required." }, { status: 403 });
    const { id } = await params;
    if (!isValidId(id)) return NextResponse.json({ error: "Opportunity not found." }, { status: 404 });
    await connectToDatabase();
    const opportunity = await Opportunity.findByIdAndDelete(id);
    if (!opportunity) return NextResponse.json({ error: "Opportunity not found." }, { status: 404 });
    return NextResponse.json({ message: "Opportunity deleted successfully." });
  } catch (error) {
    console.error("Delete opportunity error:", error);
    return NextResponse.json({ error: "Unable to delete the opportunity." }, { status: 500 });
  }
}
