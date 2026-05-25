require("./database/database");

const express = require("express");
const cors = require("cors");

const passwordRoutes = require("./routes/passwordRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/password", passwordRoutes);

app.get("/", (req, res) => {
    res.send("🔐 SecurePass Analyzer Backend Running");
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});