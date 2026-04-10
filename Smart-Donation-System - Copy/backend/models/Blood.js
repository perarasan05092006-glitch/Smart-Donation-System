const mongoose = require("mongoose");

const bloodSchema = new mongoose.Schema({
userId: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User"
},

  name:{
    type:String,
    required:true
  },

  group:{
    type:String,
    required:true
  },

  location:{
    type:String,
    required:true
  },

  phone:{
    type:String,
    required:true
  },

  urgency:{
    type:String,
    default:"Normal"
  },

  expiryTime:{
    type:Date,
    required:true
  },

requesterId:{
  type:String,
  required:true
},
requesterEmail:{
  type:String,
  required:true
},
 helpers: [
  {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }
]

},{timestamps:true});

module.exports = mongoose.model("Blood",bloodSchema);