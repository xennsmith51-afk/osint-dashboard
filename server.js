require("dotenv").config();

const token = process.env.IPINFO_TOKEN;
console.log(token);


const express = require("express");
const axios = require("axios");

const app = express();

app.use(express.static("public"));

app.get("/api/device", async (req, res) => {
    try {
        let ip =
            req.headers["x-forwarded-for"]?.split(",")[0] ||
            req.socket.remoteAddress;

        // When testing locally, ask IPinfo for your public IP
        const url = (ip === "::1" || ip === "127.0.0.1" || ip.includes("::ffff:127.0.0.1"))
            ? `https://ipinfo.io/json?token=${process.env.IPINFO_TOKEN}`
            : `https://ipinfo.io/${ip}?token=${process.env.IPINFO_TOKEN}`;

        console.log("Token:", process.env.IPINFO_TOKEN);
console.log("Request URL:", url);

const response = await axios.get(url);

console.log("IPinfo response:", response.data);

res.json(response.data);

    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Failed to get IP information." });
    }
});

app.listen(3000, () => {
    console.log("Server running!");
    console.log("http://localhost:3000");
});
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});