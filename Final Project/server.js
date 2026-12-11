
const express = require("express");
const { GoogleGenAI } = require("@google/genai");
const fs = require("fs");
const crypto = require("crypto");

require("dotenv").config();

const app = express();

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

app.use(express.json());

fs.mkdirSync(__dirname + "/images", { recursive: true });

app.use("/images", express.static(__dirname + "/images"));

app.use("/Examples", express.static(__dirname + "/Examples"));

// make the brand
app.post("/api/generate-brand", async function (req, res) {
    const answers = req.body;

    const prompt = `
        Create a complete brand based on these answers:

        ${JSON.stringify(answers)}

        Return the following information as JSON:

        {
            "brandName": "",
            "tagline": "",
            "description": "",
            "mission": "",
            "brandStory": "",
            "targetAudience": "",
            "personality": "",
            "brandVoice": "",
            "colorPalette": [
                { "name": "", "hex": "", "purpose": "" }
            ],
            "headingFont": "",
            "bodyFont": "",
            "fontReasoning": "",
            "logoIdea": "",
            "visualDirection": "",
            "marketingIdeas": [],
            "socialMediaStrategy": "",
            "captionIdeas": [],
            "contentIdeas": [],
            "productImagery": "",
            "imagePrompts": [],
            "packagingIdea": "",
            "campaignName": "",
            "campaignConcept": "",
            "campaignSlogan": ""
        }

        Include five colors, three social media captions,
        three content ideas, and three marketing ideas.

        Keep the information clear, creative, and specific
        to the user's business.
    `;

    try {
        const response = await ai.models.generateContent({
            model: process.env.GEMINI_MODEL,
            contents: prompt,
            config: {
                responseMimeType: "application/json"
            }
        });

        const brand = JSON.parse(response.text);

        console.log("Brand information generated!");

        brand.heroImage = null;

        try {
            const imagePrompt = `
                Create a wide advertisement image for this brand.

                Business: ${answers.business}
                Brand name: ${brand.brandName}
                Colors: ${JSON.stringify(brand.colorPalette)}
                Style: ${brand.visualDirection}
                Audience: ${brand.targetAudience}

                Show the actual products in a creative setting.
                Make the image match the brand's personality.
            `;

            // make the image
            const imageResponse = await ai.models.generateContent({
                model: process.env.GEMINI_IMAGE_MODEL,
                contents: imagePrompt,
                config: {
                    responseModalities: ["IMAGE"],
                    imageConfig: {
                        aspectRatio: "16:9"
                    }
                }
            });

            const parts = imageResponse.candidates[0].content.parts;

            for (let part of parts) {
                if (part.inlineData) {
                    const extension =
                        part.inlineData.mimeType === "image/jpeg"
                            ? ".jpg" : ".png";

                    const filename = crypto.randomUUID() + extension;

                    fs.writeFileSync(
                        __dirname + "/images/" + filename,
                        Buffer.from(part.inlineData.data, "base64")
                    );

                    brand.heroImage = "/images/" + filename;

                    console.log("Brand image generated!");
                    break;
                }
            }

        } catch (error) {
            console.log("Image generation failed:", error);
        }

        res.json(brand);

    } catch (error) {
        console.log(error);

        res.status(500).json({
            error: "Could not generate brand."
        });
    }
});

app.get("/", function (req, res) {
    res.sendFile(__dirname + "/index.html");
});

app.get("/:file", function (req, res) {
    const files = [
        "index.html",
        "studio.html",
        "results.html",
        "style.css",
        "script.js",
        "results.js"
    ];

    if (files.includes(req.params.file)) {
        res.sendFile(__dirname + "/" + req.params.file);
    } else {
        res.sendStatus(404);
    }
});

app.listen(process.env.PORT || 3000, function () {
    console.log("Brand Lab is running at http://localhost:3000");
});
