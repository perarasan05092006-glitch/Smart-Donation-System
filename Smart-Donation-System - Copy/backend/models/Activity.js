const mongoose = require("mongoose");

const activitySchema = new mongoose.Schema({
  title:String,
  type:String,
  status:String
},{timestamps:true});

module.exports = mongoose.model("Activity",activitySchema);