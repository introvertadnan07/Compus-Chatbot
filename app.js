const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const bodyParser = require("body-parser");
const chatRoutes = require("./routes/chat");

const app = express();

// ---------------------
// Database Connection
// ---------------------
mongoose.connect("mongodb://127.0.0.1:27017/campusChatbot")
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.log("❌ MongoDB Connection Error:", err));

// ---------------------
// Middleware Setup
// ---------------------
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// ---------------------
// Routes
// ---------------------
app.get("/", (req, res) => {
  res.render("chat"); // Renders views/chat.ejs
});

app.use("/chat", chatRoutes);

// ---------------------
// Server Setup
// ---------------------
const PORT = 8080;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
