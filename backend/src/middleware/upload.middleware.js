const multer = require("multer");
const path   = require("path");
const fs     = require("fs");

const uploadDir = path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_, __, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${Date.now()}-${req.user?.id || "u"}${ext}`);
  },
});

const fileFilter = (_, file, cb) => {
  const ok = ["image/jpeg","image/jpg","image/png","image/webp"].includes(file.mimetype);
  cb(ok ? null : new Error("Format non supporté. JPG, PNG ou WebP uniquement."), ok);
};

module.exports = multer({
  storage,
  fileFilter,
  limits: { fileSize: parseInt(process.env.MAX_FILE_SIZE) || 8 * 1024 * 1024, files: 10 },
});