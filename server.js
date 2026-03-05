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

app.listen(3000, () => {
    console.log("Server listening on port 3000");
})