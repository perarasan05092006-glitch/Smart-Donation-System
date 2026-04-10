const BloodRequest = require("../models/Blood");
const Donor = require("../models/Donor");
const User = require("../models/User");
const { sendHelpMail } = require("../services/mailService");


// ⭐ ADD BLOOD REQUEST
exports.addBloodRequest = async (req,res)=>{
  try{

    const { userId, requesterEmail } = req.body;

    if(!userId || !requesterEmail){
      return res.status(400).json({
        message:"UserId and requesterEmail required"
      });
    }

    const blood = await BloodRequest.create({
      ...req.body,
      helpers:[],
      userId,
      requesterEmail
    });

    res.json({
      message:"Blood Request Added",
      blood
    });

  }catch(err){
    console.log("ADD BLOOD ERROR:",err);
    res.status(500).json({error:err.message});
  }
};



// ⭐ GET ACTIVE BLOOD REQUESTS
exports.getBloodRequests = async (req,res)=>{
  try{

    const now = new Date();

    const bloods = await BloodRequest.find({
      expiryTime:{ $gt: now }
    }).sort({createdAt:-1});

    res.json(bloods);

  }catch(err){
    console.log("GET BLOOD ERROR:",err);
    res.status(500).json({error:err.message});
  }
};



// ⭐ UPDATE BLOOD REQUEST
exports.updateBloodRequest = async (req,res)=>{
  try{

    const blood = await BloodRequest.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new:true }
    );

    res.json({
      message:"Blood Updated",
      blood
    });

  }catch(err){
    console.log("UPDATE ERROR:",err);
    res.status(500).json({error:err.message});
  }
};



// ⭐ DELETE BLOOD REQUEST
exports.deleteBloodRequest = async (req,res)=>{
  try{

    await BloodRequest.findByIdAndDelete(req.params.id);

    res.json({
      message:"Blood Request Deleted"
    });

  }catch(err){
    console.log("DELETE ERROR:",err);
    res.status(500).json({error:err.message});
  }
};



// ⭐⭐ MAIN FEATURE — HELP BLOOD REQUEST + SEND EMAIL
exports.helpBloodRequest = async (req, res) => {
  try {

    console.log("🔥 HELP API HIT");

    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({
        message: "Helper UserId required"
      });
    }

    // ✅ 1. Find Blood Request
    const blood = await BloodRequest.findById(req.params.id)
      .populate("userId"); // requester data

    if (!blood) {
      return res.status(404).json({
        message: "Blood request not found"
      });
    }

    // ✅ 2. Find Helper User Details
    const helperUser = await User.findById(userId);

    if (!helperUser) {
      return res.status(404).json({
        message: "Helper user not found"
      });
    }

    // ✅ 3. Save Helper in Helpers Array
    if (!blood.helpers) {
      blood.helpers = [];
    }

    if (!blood.helpers.includes(userId)) {
      blood.helpers.push(userId);
      await blood.save();
    }

    // ✅ 4. Prepare Helper Details Object
    const helperDetails = {
      name: helperUser.firstName,
      phone: helperUser.phone,
    };

    // ✅ 5. Send Mail to Blood Requester
    await sendHelpMail(blood.userId.email, helperDetails);

    res.json({
      message: "Help Request Sent + Mail Sent Successfully"
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      error: err.message
    });
  }
};