require("dotenv").config();

const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();

app.use(cors());
app.use(express.json());


// Home route
app.get("/", (req, res) => {
    res.send("Fashion AI Backend Running Successfully 🚀");
});


// Chat API
app.post("/chat", async (req, res) => {

    const message = req.body.message;

    try {

        const response = await axios.post(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.GOOGLE_API_KEY}`,
            {
                contents: [
                    {
                        parts: [
                            { text: message }
                        ]
                    }
                ]
            }
        );

        const reply =
        response.data.candidates[0].content.parts[0].text;

        res.json({ reply });

    } catch (error) {

        console.log(error);

        res.json({
            reply: "AI server error"
        });

    }

});


// Start server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});