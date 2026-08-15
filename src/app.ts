//const express = require("express");
import express from "express";
import 'dotenv/config'



const app = express();
const PORT = process.env.PORT;
//config view engine
app.set('view engine', 'ejs');
app.set('views', __dirname +'/views');
app.get("/" , (get, res)=> {
  res.render("home.ejs")
})

app.get("/", (req, res) => {
  res.send("Hello Word update nodemon")
});
app.get("/abc", (req, res) => {
  res.send("Hello Word update abc")
});
app.listen(PORT, () => {
  console.log(`My app is running on port : ${PORT} `);
});
