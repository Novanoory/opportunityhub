import { redirect } from "next/navigation";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import DashboardClient from "@/components/DashboardClient";
import { getCurrentUser } from "@/lib/auth";
import connectToDatabase from "@/lib/mongodb";
import User from "@/models/User";
export default async function DashboardPage() { const token = await getCurrentUser(); if (!token) redirect("/login"); await connectToDatabase(); const user = await User.findById(token.userId); if (!user) redirect("/login"); return <main><Navbar /><DashboardClient user={{ name: user.name, email: user.email }} /><Footer /></main>; }
