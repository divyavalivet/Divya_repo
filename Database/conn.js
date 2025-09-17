const mongoose = require("mongoose");
mongoose.connect('mongodb+srv://havefunalltime123_db_user:nf6VZnsULxpyTETO@divyaecommercesite.4wyj5bn.mongodb.net/?retryWrites=true&w=majority&appName=Divyaecommercesite')
.then (()=> {
    console.log("Connect to DB")
})
.catch((err)=> {
    console.log("disconnected from DB",err)
})