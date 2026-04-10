const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema({
  userId:{
    type:String,
    required:true
  },
  requestedBy:{
 type:String,
 default:null,
},
  donorName:{
    type:String,
    required:true
  },
  phone:{
    type:String,
    required:true
  },
  
  email:String,
  description:String,
  quantity:String,
  location:String,
  preparedTime:String,
  expiryTime:String,
  status:{
    type:String,
    default:"available"
  }
},{timestamps:true});


module.exports = mongoose.model("Food",foodSchema);