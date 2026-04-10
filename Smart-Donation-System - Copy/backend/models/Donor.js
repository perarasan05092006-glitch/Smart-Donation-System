const mongoose = require("mongoose");

const donorSchema = new mongoose.Schema({
  userId:{
    type:String,
    required:true
  },

  name:{
    type:String,
    required:true
  },

  group:{
    type:String,
    required:true
  },

  phone:{
    type:String,
    required:true
  },

  location:{
    type:String,
    required:true
  },

  available:{
    type:Boolean,
    default:true
  }

},{timestamps:true});

module.exports = mongoose.model("Donor",donorSchema);