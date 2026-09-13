"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
export default function Navbar() {
  const [user, setUser] = useState(null); const router = useRouter();
  useEffect(() => { fetch("/api/auth/me").then((response) => response.ok ? response.json() : null).then((data) => setUser(data?.user || null)).catch(() => setUser(null)); }, []);
  async function logout() { await fetch("/api/auth/logout", { method: "POST" }); setUser(null); router.push("/"); router.refresh(); }
  return <header className="navbar"><div className="container nav-content"><Link href="/" className="brand"><span>O</span> OpportunityHub</Link><nav aria-label="Main navigation"><Link href="/">Home</Link><Link href="/opportunities">Opportunities</Link>{user && <Link href="/dashboard">Dashboard</Link>}{user?.role === "admin" && <Link href="/admin">Admin</Link>}</nav><div className="nav-actions">{user ? <button className="button button-small" onClick={logout}>Logout</button> : <><Link href="/login">Login</Link><Link href="/register" className="button button-small">Register</Link></>}</div></div></header>;
}
