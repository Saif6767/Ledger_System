import express from "express";
import ledgerRoutes from "./routes/ledger.routes.js";
import errorHandler from "./middleware/error.middleware.js";

const app = express();

app.use(express.json());
app.use("/ledger", ledgerRoutes);
app.use(errorHandler);

export default app;
