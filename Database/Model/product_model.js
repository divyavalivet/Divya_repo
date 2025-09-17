const {default : mongoose } = require ("mongoose");

const productSchema = new mongoose.Schema({
    name : String,
    price : Number,
    category : String,
    brand : String,
    rating : Number
});

module.exports = mongoose.model("Product", productSchema);
