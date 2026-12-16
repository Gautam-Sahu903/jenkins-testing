//console.log("Hello this is Docker");
//console.log("my first node.js application.");

const express = require("express")
const app = express();
app.get("/",(req,res)=>{
    res.send("Hello this is my first web server.....")
})

app.get("/api",(req,res)=>{
    res.send("Hello this is my first web server 2.")
})

app.listen(3000, ()=>{
    console.log("server running on port 3000.");
    console.log("http://localhost:3000/");
    
})