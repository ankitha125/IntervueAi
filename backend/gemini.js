require("dotenv").config();
const fetch = require("node-fetch");

const API_KEY = process.env.GEMINI_API_KEY;

async function test() {
  const res = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models",
    {
      headers: {
        "x-goog-api-key": API_KEY,
      },
    }
  );

  const data = await res.json();
  console.log(data);
}

test().catch(console.error);
