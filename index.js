const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/gamepasses", async (req, res) => {
    const userId = req.query.userId;
    if (!userId) return res.json({ error: "Missing userId" });

    try {
        const url = `https://games.roblox.com/v1/users/${userId}/game-passes`;
        const data = await axios.get(url);

        let passes = data.data.data;

        res.json(passes);
    } catch (err) {
        res.json({ error: "Roblox API error", details: err.message });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log("Servidor escuchando en puerto " + PORT);
});
