const {default : mongoose, model } = require ("mongoose");

const prodschema =  new mongoose.schema( 
    {
        id : String,
        name: String,
        price: Number,
        category : String,
        instock : Boolean,
        description : String,
        product_img : String });

    module.exports = mongoose model('product_model',prodschema);

