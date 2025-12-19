import express from "express";
import {
  createLedger,
  getAllLedgers,
  getLedgerById
} from "../controllers/ledger.controller.js";
import checkRole from "../middleware/auth.middleware.js";

const router = express.Router();

// ADMIN only
router.post("/", checkRole(["admin"]), createLedger);

// ADMIN + VIEWER
router.get("/", checkRole(["admin", "viewer"]), getAllLedgers);
router.get("/:id", checkRole(["admin", "viewer"]), getLedgerById);

export default router;
