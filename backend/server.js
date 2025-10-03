require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();
connectDB();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/expenses", require("./routes/expenseRoute"));
app.use("/api/ai", require("./routes/aiRoutes"));


app.listen(process.env.PORT, () =>
  console.log(`Server running on port ${process.env.PORT}`)
);
