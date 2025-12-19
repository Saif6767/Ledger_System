import Ledger from "../models/ledger.model.js";

// ADMIN creates ledger
export const createLedger = async (req, res) => {
  try {
    const { amount, note } = req.body;

    // Check if same entry already exists
    const existing = await Ledger.findOne({ amount, note });
    if (existing) {
      return res.status(400).json({ message: "Duplicate ledger entry not allowed" });
    }

    // Create new entry
    const entry = new Ledger({ amount, note });
    await entry.save();

    res.status(201).json(entry);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all ledgers
export const getAllLedgers = async (req, res) => {
  const data = await Ledger.find();
  res.json(data);
};

// Get ledger by id
export const getLedgerById = async (req, res) => {
  const data = await Ledger.findById(req.params.id);
  res.json(data);
};
