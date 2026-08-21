const express = require("express");

const app = express();

const connectDB = require("./config/database");

const User = require("./model/user");

app.post("/signup", async (req, res) => {
    try {
        // const { username, age, gender, email, password } = req.body;

        const newUser = new User({
            username:"Amresh Jha",
            age: 25,
            gender: "Male",
            email: "amresh@example.com",
            password: "password123"
        });
        await newUser.save();
        // res.status(201).json(newUser);
        res.send("User created successfully");
    }catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});

connectDB().then(() => {
    console.log("Database connected successfully");

    app.listen(3000, () => {
        console.log("Server is listening Successfully on Port 3000...");
    });

}).catch((err) => {
    console.error("Database connection failed", err);
})