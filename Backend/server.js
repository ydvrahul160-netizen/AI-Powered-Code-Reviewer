

// import path from "path";



// require("dotenv").config();
// const app = require("./src/app");

// const PORT = process.env.PORT || 3000;


// app.use(express.static(path.join(_dirname, "/Frontend/dist")))
// app.get('*', (req, res) => {
//   res.sendFile(path.resolve(_dirname, "Frontend", "dist", "index.html"));
// })


// app.listen(PORT, () => {
//   console.log(`Server is running on port ${PORT}`);
// });


// const  _dirname = path.resolve();


const fs = require("fs");

const path = require("path");
const express = require("express");
require("dotenv").config();

const app = require("./src/app");

const PORT = process.env.PORT || 3000;

const distPath = path.resolve(__dirname, "../Frontend/dist");

app.use(express.static(distPath));

// SPA fallback
app.get(/^(?!\/ai).*/, (req, res) => {
  res.sendFile(path.join(distPath, "index.html"));
});


app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});


// console.log("Dist Path:", distPath);
// console.log("Dist Exists:", fs.existsSync(distPath));
// console.log("Assets Exists:", fs.existsSync(path.join(distPath, "assets")));


// console.log(process.env.GOOGLE_GEMINI_KEY);


const dotenv = require("dotenv");

const result = dotenv.config();

// console.log("Dotenv Result:", result);
// console.log("Gemini Key:", process.env.GOOGLE_GEMINI_KEY);