require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/sort", (req, res) => {
    const {data} = req.body;

    if(!data || typeof data !== "string") {
        return res.status(404).json({
            error: "The 'data' must be a string."
        });
    }

    const sorted = data.split("").sort((a, b) => a.localeCompare(b));

    res.json({
        word: sorted
    });
});
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
})