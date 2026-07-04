const mongoose = require("mongoose");

main()
 .then(()=> {
    console.log("connection with db successful");
 }).catch(err => console.log(err));

async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
};

const chat = require("./models/chat.js");

let allChats = [
    {
        from: "neha",
        to: "preeti",
        msg: "send me notes for the exam",
        created_at: new Date(),
    },
    {
        from: "rohit",
        to: "mohit",
        msg: "teach me JS callbacks",
        created_at: new Date(),
    },
    {
        from: "rahul",
        to: "arjun",
        msg: "are you coming to college tomorrow?",
        created_at: new Date(),
    },
];

chat.insertMany(allChats);
