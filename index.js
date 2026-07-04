const express = require("express");
const app = express();
const port = 8080;
const mongoose = require("mongoose");
const path = require("path");
const chat = require("./models/chat.js");
const methodoverride = require("method-override")

app.set("views", path.join(__dirname, "views"))
app.set("view engine", "ejs");
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname, "public")))
app.use(methodoverride("_method"));

app.listen(8080, () => {
    console.log(`server is listening on port ${port}`)
});

// just a sanity check that the server is up
app.get("/", (req, res) => {
    res.send("root is working");
});

// show every chat
app.get("/chats", async (req,res)=>{
    let chats = await chat.find();
    res.render("index.ejs", {chats})
})

// create a new chat from the "new chat" form
app.post("/chats", async (req, res) => {
    let { from, to, msg } = req.body;
    let newchat = new chat({
        from,
        to,
        msg,
        created_at: new Date()
    });

    await newchat.save();
    console.log(newchat);
    res.redirect("/chats");
})

// render the "new chat" form
app.get("/chats/new", (req, res)=>{
    res.render("new.ejs");
})

// render the edit form, pre-filled with the chat we're editing
app.get("/chats/:id/edit", async (req,res)=>{
    let {id} = req.params;
    let foundChat = await chat.findById(id);
    res.render("edit.ejs", {chat: foundChat})
});

// update a chat's message (edit form submits here via method-override)
app.put("/chats/:id", async (req,res)=>{
    let {id} = req.params;
    let {msg: 
    newmsg} = req.body;
    let updatedchat = await chat.findByIdAndUpdate(id,
    { msg: newmsg},
    { runValidators:true, new: true}
    );
    console.log(updatedchat);
    res.redirect("/chats");
})

// delete a chat (delete button submits here via method-override)
app.delete("/chats/:id", async (req,res)=>{
    let {id} = req.params;
   let chatdeleted =  await chat.findByIdAndDelete(id);
   console.log(chatdeleted);
   res.redirect("/chats");
})

main()
 .then(()=> {
    console.log("connection with db successful");
 }).catch(err => console.log(err));

async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
};

