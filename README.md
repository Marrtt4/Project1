Brand Lab

Brand Lab is a website that uses AI to turn a business idea into a full brand. CSCI 331 Group Project.

What it does
- You answer a 5-step form about your business, colors, personality, and marketing
- Gemini creates a brand name, tagline, mission, brand story, color palette, fonts, logo idea, and marketing and social media ideas
- It also generates an ad image for the brand
- You can download the brand kit from the results page

How to run
You need Node.js 22 or newer.

1. Open a terminal and go into the project folder: `cd "Final Project"`
2. Run `npm install`
2. Make a `.env` file with your Gemini key:
   GEMINI_API_KEY=your key here
   GEMINI_MODEL=model name
   GEMINI_IMAGE_MODEL=image model name
3. Run `npm start`
4. Go to http://localhost:3000
