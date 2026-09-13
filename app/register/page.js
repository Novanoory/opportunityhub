import Link from "next/link";
import AuthForm from "@/components/AuthForm";
import Navbar from "@/components/Navbar";
export default function RegisterPage() { return <main><Navbar /><section className="auth-page"><div className="auth-card"><p className="eyebrow">Join OpportunityHub</p><h1>Create your account</h1><p>Save opportunities and track each application.</p><AuthForm mode="register" /><p>Already have an account? <Link href="/login" className="text-link">Log in</Link></p></div></section></main>; }
