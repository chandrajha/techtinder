const express = require("express");

const app = express();

const connectDB = require("./config/database");

const User = require("./model/user");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Define a route for user signup

app.post("/signup", async (req, res) => {
    try {
        const { username, age, gender, email, password } = req.body;

        const newUser = new User({
            username,
            age,
            gender,
            email,
            password
        });
        await newUser.save();
        res.status(201).json(newUser);
    }catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});

// Define a route to specific user by emailId

app.get("/feeds/:email", async (req, res) => {
    try {
        const email = req.params.email;        
        const user = await User.findOne({ email: email });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json(user);
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});

// Define a route for fetching all users

app.get("/feeds", async (req,res)=>{
    try{
        const users = await User.find();
        res.status(200).json(users);
    }catch(err){
        console.error(err.message);
        res.status(500).send("Server Error");
    }
})

// Start the server after connecting to the database

connectDB().then(() => {
    console.log("Database connected successfully");

    app.listen(3000, () => {
        console.log("Server is listening Successfully on Port 3000...");
    });

}).catch((err) => {
    console.error("Database connection failed", err);
})