// //working gemini api key project run on terinal only

// const { GoogleGenerativeAI } = require("@google/generative-ai");

// // Access your API key as an environment variable (see "Set up your API key" above)
// const genAI = new GoogleGenerativeAI("AIzaSyAF3cp5upiX6WUcx9IdCw9APmEr4bEKIEw");

// async function run() {
//   // For text-only input, use the gemini-pro model
//   const model = genAI.getGenerativeModel({ model: "gemini-pro"});

//   const prompt = "Write a story about a magic backpack."

//   const result = await model.generateContent(prompt);
//   const response = await result.response;
//   const text = response.text();
//   console.log(text);
// }

// run();

const { GoogleGenerativeAI } = require("@google/generative-ai");

// Initialize with your actual API key
const genAI = new GoogleGenerativeAI("AIzaSyAF3cp5upiX6WUcx9IdCw9APmEr4bEKIEw");

async function run() {
  // Use the flash version of the model
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" }); // This is the latest name; "2.5" isn't officially public in the API as of now

  const prompt = "Explain how AI works in a few words";

  const result = await model.generateContent(prompt);
  const response = await result.response;
  const text = await response.text();
  console.log(text);
}

run();
