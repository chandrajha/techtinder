const express = require("express");

const app = express();

app.use("/hello",(req,res)=>{
    res.send("Hello From Server !!!")
})

app.use("/api",(req,res)=>{
    res.send("Fetched Api Details..")
})

app.listen(3000,()=>{
    console.log("Server is listening Successfully on Port 3000...");
});