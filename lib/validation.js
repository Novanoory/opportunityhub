const validTypes = ["Internships", "Jobs", "Scholarships", "Courses", "Certifications", "Hackathons"];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateRegistration(data) {
  if (!data.name?.trim() || !data.email?.trim() || !data.password) return "Name, email, and password are required.";
  if (!emailPattern.test(data.email)) return "Please provide a valid email address.";
  if (data.password.length < 8) return "Password must be at least 8 characters long.";
  return null;
}

export function validateLogin(data) {
  if (!data.email?.trim() || !data.password) return "Email and password are required.";
  if (!emailPattern.test(data.email)) return "Please provide a valid email address.";
  return null;
}

export function validateOpportunity(data) {
  const required = ["title", "organization", "type", "location", "description", "deadline", "applyUrl"];
  if (required.some((field) => !data[field] || !String(data[field]).trim())) return "Title, organization, type, location, description, deadline, and applyUrl are required.";
  if (!validTypes.includes(data.type)) return "Please provide a valid opportunity type.";
  if (Number.isNaN(new Date(data.deadline).getTime())) return "Please provide a valid deadline.";
  try { new URL(data.applyUrl); } catch { return "Please provide a valid application URL."; }
  if (data.skills && (!Array.isArray(data.skills) || data.skills.some((skill) => typeof skill !== "string"))) return "Skills must be an array of strings.";
  return null;
}

export { validTypes };
