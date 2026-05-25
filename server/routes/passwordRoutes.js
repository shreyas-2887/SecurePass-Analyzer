const express = require("express");
const bcrypt = require("bcryptjs");

const router = express.Router();

const analyzePassword = require("../utils/passwordAnalyzer");

const db = require("../database/database");

router.post("/analyze", async (req, res) => {

    const { password } = req.body;

    if (!password) {
        return res.status(400).json({
            error: "Password is required"
        });
    }

    // Analyze password
    const result = analyzePassword(password);

    // Check old passwords
    db.all(
        "SELECT password_hash FROM password_history",
        [],
        async (err, rows) => {

            if (err) {
                return res.status(500).json({
                    error: err.message
                });
            }

            let reused = false;

            for (const row of rows) {

                const match = await bcrypt.compare(
                    password,
                    row.password_hash
                );

                if (match) {
                    reused = true;
                    break;
                }
            }

            // If reused
            if (reused) {

                result.reused = true;

                result.feedback.push(
                    "Password was already used before."
                );

            } else {

                result.reused = false;

                // Save new password hash
                const hashedPassword = await bcrypt.hash(password, 10);

                db.run(
                    "INSERT INTO password_history (password_hash) VALUES (?)",
                    [hashedPassword]
                );
            }

            res.json(result);
        }
    );
});

module.exports = router;