const express = require('express');
require('dotenv').config();
const app = express();
const path = require('path');
const jwt = require('jsonwebtoken');
app.use(express.json()); // middleware to parse json
const notes = []; // in-memory array to store notes
const users = [];
app.post("/signup", (req,res) =>{
    const username = req.body.username; // get user from request body in json
    const password = req.body.password; // get password from request body in json
    const userExists = users.find(user => user.username === username);
    if(userExists){
      return res.status(403).json({
            message: "User already exists"
        })

    } // check if user already exists
    users.push({ username: username, password: password });
    res.json({
        message: "User created successfully"
    });
});
//sign in
app.post("/signin", (req,res) =>{
    const username = req.body.username; // get user from request body in json
    const password = req.body.password; // get password from request body in json
    const user = users.find(user => user.username === username && user.password === password);
    if(!user){
        return res.status(403).json({
            message : "invalid credentials"
        })
    }
    const token = jwt.sign({ username : username},"process.env.JWT_SECRET");// generate token
    res.json({
        token: token
    })
})
 // middleware to parse json
// post a note 
// authnticated endptt
app.post("/notes", (req,res) =>{
    const token = req.headers.token; // get token from request headers
    if(!token){
        return res.status(403).json({
            message: "Token is required"
        })
    }
    const decoded = jwt.verify(token, "process.env.JWT_SECRET"); // verify token
    const username = decoded.username; // get username from decoded token
    if(!username){
        return res.status(403).json({
            message: "Invalid token"
        })
    }

    const note = req.body.note;// get note from request body in json
    notes.push({ username: username, note: note }); // add note to notes array
    res.json({
        message: "Note added successfully"
    })
})

// get note
app.get("/notes", (req,res) =>{

    const usernotes = notes.filter(note => notes.username === username); // filter notes by username
    res.json({
         notes: usernotes
    })
})
app.get("/" ,(req,res) =>{
    res.sendFile(path.join(__dirname ,"frontend", "index.html"))
})
app.get("/signin" ,(req,res) =>{
    res.sendFile(path.join(__dirname ,"frontend", "signin.html"))
})
app.get("/signup" ,(req,res) =>{
    res.sendFile(path.join(__dirname,"frontend", "signup.html"))
})

app.listen(3000);