import mongoose from "mongoose";

const medicineSchema = new mongoose.Schema({
  name: String,
  stock_count: Number,
  expiry_date: String,
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
});

export default mongoose.model("Medicine", medicineSchema);
