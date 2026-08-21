const express = require("express");

const app = express();

// app.use("/hello",(req,res)=>{
//     res.send("Hello From Server !!!")
// })

app.get("/user",(req,res)=>{
    res.send("Fetched Api Details..")
})

app.post("/user",(req,res)=>{
    res.send("Fetched Api Details..Post")
})

app.patch("/user",(req,res)=>{
    res.send("Fetched Api Details..Patch")
})

app.put("/user",(req,res)=>{
    res.send("Fetched Api Details..Put")
})

app.delete("/user",(req,res)=>{
    res.send("Fetched Api Details..Delete")
})

app.listen(3000,()=>{
    console.log("Server is listening Successfully on Port 3000...");
});