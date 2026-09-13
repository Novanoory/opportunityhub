import { redirect } from "next/navigation";
import Footer from "@/components/Footer"; import Navbar from "@/components/Navbar"; import DashboardClient from "@/components/DashboardClient"; import { getCurrentUser } from "@/lib/auth";
export default async function ApplicationsPage() { if (!await getCurrentUser()) redirect("/login"); return <main><Navbar /><DashboardClient section="applications" /><Footer /></main>; }
