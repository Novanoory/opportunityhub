import "./globals.css";



export const metadata = {
  title: "OpportunityHub | Student Career Opportunities",
  description: "Discover internships, jobs, scholarships, courses, and more.",
};



export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
