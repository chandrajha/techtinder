const express = require("express");

const app = express();


app.get("/user",(req,res)=>{
    // http://localhost:3000/user?userid=1234&userName=amresh
    console.log(req.query);
    res.send("Fetched Api Details with query..")
})

app.get("/user/:id/:name",(req,res)=>{
    // http://localhost:3000/user/1234/amresh
    console.log(req.params);
    res.send("Fetched Api Details with ID..")
})



app.listen(3000,()=>{
    console.log("Server is listening Successfully on Port 3000...");
});