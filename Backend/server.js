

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




const path = require("path");
const express = require("express");
require("dotenv").config();

const app = require("./src/app");

const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "../Frontend/dist")));

app.get("/{*any}", (req, res) => {
  res.sendFile(path.join(__dirname, "../Frontend/dist/index.html"));
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
