import Link from "next/link";

export default function Footer() {
  return <footer className="footer"><div className="container footer-content"><div><Link href="/" className="brand"><span>O</span> OpportunityHub</Link><p>Helping students find their next big opportunity.</p></div><p>© {new Date().getFullYear()} OpportunityHub. Built for students.</p></div></footer>;
}
