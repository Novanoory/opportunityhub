import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  opportunity: { type: mongoose.Schema.Types.ObjectId, ref: "Opportunity", required: true },
  status: { type: String, enum: ["Applied", "Interview", "Rejected", "Accepted"], default: "Applied" },
  appliedAt: { type: Date, default: Date.now },
}, { timestamps: { createdAt: true, updatedAt: true } });

applicationSchema.index({ user: 1, opportunity: 1 }, { unique: true });
export default mongoose.models.Application || mongoose.model("Application", applicationSchema);
