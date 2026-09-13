import { redirect } from "next/navigation";
import AdminClient from "@/components/AdminClient";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { requireAdmin } from "@/lib/auth";
export default async function AdminPage() { if (!await requireAdmin()) redirect("/dashboard"); return <main><Navbar /><AdminClient /><Footer /></main>; }
