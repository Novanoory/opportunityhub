import mongoose from "mongoose";

const opportunitySchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 160 },
  organization: { type: String, required: true, trim: true, maxlength: 160 },
  type: { type: String, required: true, enum: ["Internships", "Jobs", "Scholarships", "Courses", "Certifications", "Hackathons"] },
  location: { type: String, required: true, trim: true, maxlength: 120 },
  description: { type: String, required: true, trim: true, maxlength: 5000 },
  deadline: { type: Date, required: true },
  applyUrl: { type: String, required: true, trim: true },
  skills: { type: [String], default: [] },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Opportunity || mongoose.model("Opportunity", opportunitySchema);
