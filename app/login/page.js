import Link from "next/link";
import AuthForm from "@/components/AuthForm";
import Navbar from "@/components/Navbar";
export default function LoginPage() { return <main><Navbar /><section className="auth-page"><div className="auth-card"><p className="eyebrow">Welcome back</p><h1>Log in</h1><p>Continue building your career path.</p><AuthForm mode="login" /><p>New here? <Link href="/register" className="text-link">Create an account</Link></p></div></section></main>; }
