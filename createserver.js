//import express from "express";
const express = require("express");
require("./Database/conn.js");
const app = express();
const port = 4000 || process.env.PORT;

const Product = require("./Database/Model/product_model.js");

app.get("/",(req,res) => {
    res.send("Hey, server is running fine")
});

app.get("/product",async(req,res)=> {
    try{
        const response = await Product.find();
        res.status(200).json(response);
    } catch (error) {
        res.status(503).json({ message: "Service Unavailable" });
    }
});

//get routes/offers : [{name,discount,expiry}] 


//listen mean start the server at port 4000
app.listen(port,()=> {
    console.log(`Server is running on port ${port}`);
});

