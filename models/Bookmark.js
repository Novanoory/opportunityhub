import mongoose from "mongoose";

const bookmarkSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  opportunity: { type: mongoose.Schema.Types.ObjectId, ref: "Opportunity", required: true },
  createdAt: { type: Date, default: Date.now },
});

bookmarkSchema.index({ user: 1, opportunity: 1 }, { unique: true });
export default mongoose.models.Bookmark || mongoose.model("Bookmark", bookmarkSchema);
