require("dotenv").config();
const express = require("express");
const connectDB = require("./config/database.js");
const errorMiddleware = require("./middleware/errorMiddleware.js");

const app = express();
app.use(express.json());

connectDB();

// Routes
app.use("/api/auth", require("./routes/authRoutes.js"));
app.use("/api/user", require("./routes/userRoutes.js"));
app.use("/api/todos", require("./routes/todoRoutes.js"));

app.use(errorMiddleware);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
