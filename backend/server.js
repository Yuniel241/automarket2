require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");

const authRoutes     = require("./src/routes/auth.routes");
const listingRoutes  = require("./src/routes/listing.routes");
const userRoutes     = require("./src/routes/user.routes");
const uploadRoutes   = require("./src/routes/upload.routes");
const messageRoutes  = require("./src/routes/message.routes");
const adminRoutes    = require("./src/routes/admin.routes");

const app  = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:3000", "http://127.0.0.1:5173", "http://192.168.1.88:5173"],
  credentials: true,
  methods: ["GET","POST","PUT","DELETE","OPTIONS"],
  allowedHeaders: ["Content-Type","Authorization"],
}));

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "src/uploads")));

app.use("/api/auth",     authRoutes);
app.use("/api/listings", listingRoutes);
app.use("/api/users",    userRoutes);
app.use("/api/upload",   uploadRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/admin",    adminRoutes);

app.get("/api/health", (_, res) => res.json({ status: "OK" }));

// Erreurs globales
app.use((err, req, res, next) => {
  console.error("❌", err.message);
  res.status(err.status || 500).json({ success: false, message: err.message || "Erreur serveur" });
});

app.use((req, res) => res.status(404).json({ success: false, message: "Route introuvable" }));

app.listen(PORT, '0.0.0.0', () => {
  console.log(`\n🚀 AutoMarket API`);
  console.log(`🏠 Local:   http://localhost:${PORT}/api`);
  console.log(`🌐 Network: http://192.168.1.88:${PORT}/api\n`);
});