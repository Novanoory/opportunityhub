import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import connectToDatabase from "@/lib/mongodb";
import { validateOpportunity } from "@/lib/validation";
import Opportunity from "@/models/Opportunity";

export const runtime = "nodejs";

export async function GET(request) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type");
    const location = searchParams.get("location");
    const search = searchParams.get("search");
    const filter = {};
    if (type) filter.type = type;
    if (location) filter.location = location;
    if (search) filter.$or = ["title", "organization", "description", "skills"].map((field) => ({ [field]: { $regex: search, $options: "i" } }));
    const opportunities = await Opportunity.find(filter).sort({ createdAt: -1 });
    return NextResponse.json({ opportunities });
  } catch (error) {
    console.error("Get opportunities error:", error);
    return NextResponse.json({ error: "Unable to load opportunities." }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    if (!(await requireAdmin())) return NextResponse.json({ error: "Admin access is required." }, { status: 403 });
    const data = await request.json();
    const error = validateOpportunity(data);
    if (error) return NextResponse.json({ error }, { status: 400 });
    await connectToDatabase();
    const opportunity = await Opportunity.create(data);
    return NextResponse.json({ opportunity }, { status: 201 });
  } catch (error) {
    console.error("Create opportunity error:", error);
    return NextResponse.json({ error: "Unable to create the opportunity." }, { status: 500 });
  }
}
