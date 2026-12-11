const express = require("express");
const multer = require("multer");
const path = require("path");
const crypto = require("crypto");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Configure storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, "../uploads"));
    },

    filename: (req, file, cb) => {
        const extensions = {
            "image/jpeg": ".jpg",
            "image/png": ".png",
            "image/webp": ".webp"
        };

        const uniqueName = crypto.randomUUID();

        cb(null, uniqueName + extensions[file.mimetype]);
    }
});

// Allow selected image formats
const fileFilter = (req, file, cb) => {
    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error("Only JPG, PNG and WEBP images are allowed"));
    }
};

// Configure Multer
const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 1
    }
});

// Protected image upload route
router.post("/", authMiddleware, (req, res) => {
    upload.single("image")(req, res, (error) => {

        if (error) {
            return res.status(400).json({
                message: error.code === "LIMIT_FILE_SIZE"
                    ? "Image must be smaller than 5 MB"
                    : error.message
            });
        }

        if (!req.file) {
            return res.status(400).json({
                message: "Please select an image"
            });
        }

        res.status(201).json({
            message: "Image uploaded successfully",
            filename: req.file.filename,
            imageUrl: `/uploads/${req.file.filename}`
        });
    });
});

module.exports = router;