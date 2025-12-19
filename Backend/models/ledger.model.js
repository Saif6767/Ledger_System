import mongoose from "mongoose";

const ledgerSchema = new mongoose.Schema({
  amount: {
    type: Number,
    required: true
  },
  note: {
    type: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Update block
ledgerSchema.pre("updateOne", function () {
  throw new Error("Ledger cannot be updated");
});

// Delete block
ledgerSchema.pre("deleteOne", function () {
  throw new Error("Ledger cannot be deleted");
});

const Ledger = mongoose.model("Ledger", ledgerSchema);
export default Ledger;
