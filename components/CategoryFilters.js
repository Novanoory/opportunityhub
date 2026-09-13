import Link from "next/link";
const icons = { Internships: "💼", Jobs: "↗", Scholarships: "🎓", Courses: "▣", Certifications: "✓", Hackathons: "⚡" };
export default function CategoryFilters({ categories, activeCategory, onSelect, compact = false }) {
  if (onSelect) return <div className="filter-chips" aria-label="Opportunity categories"><button className={!activeCategory ? "active" : ""} onClick={() => onSelect("")}>All</button>{categories.map((category) => <button key={category} className={activeCategory === category ? "active" : ""} onClick={() => onSelect(category)}>{category}</button>)}</div>;
  return <div className={compact ? "filter-chips" : "category-grid"}>{categories.map((category) => <Link key={category} href={`/opportunities?category=${category}`} className={compact ? "filter-link" : "category-card"}>{!compact && <span className="category-icon">{icons[category]}</span>}<span>{category}</span>{!compact && <small>Explore →</small>}</Link>)}</div>;
}
