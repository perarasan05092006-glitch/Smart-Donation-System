
const Food = require("../models/Food");
const User =require("../models/User")
const { sendFoodMail } = require("../services/mailService");


// ⭐ ADD FOOD
const addFood = async (req,res)=>{
  try{

    const { userId, donorEmail } = req.body;

    const food = await Food.create({
      ...req.body,
      userId,
      donorEmail,   // ⭐ IMPORTANT
      status:"available"
    });

    res.json({
      message:"Food Posted Successfully",
      food
    });

  }catch(err){
    console.log("ADD FOOD ERROR:",err);
    res.status(500).json}}


const getFoods = async (req,res)=>{
  try{

    const now = new Date();

    const foods = await Food.find({
      status: { $ne:"completed" }   
    }).sort({createdAt:-1});

    res.json(foods);

  }catch(err){
    res.status(500).json({message:"Error fetching foods"});
  }
};
const completeFood = async (req,res)=>{
  try{

    const food = await Food.findByIdAndUpdate(
      req.params.id,
      { status:"completed" },
      { new:true }
    );

    res.json({
      message:"Food Donation Completed",
      food
    });

  }catch(err){
    res.status(500).json({message:"Error completing"});
  }
};




const requestFood = async (req,res)=>{
  try{

    console.log("🔥 FOOD REQUEST API HIT");

    const { userId} = req.body;

    const food = await Food.findById(req.params.id);

    if(!food){
      return res.status(404).json({message:"Food not found"});
    }

    food.status = "requested";
    food.requestedBy = userId;

    await food.save();
    
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const requesterName=user.firstName;

    const  requesterPhone=user.phone;

    const donar=await User.findById(food.userId);

    // ✅ EMAIL INSIDE FUNCTION
    await sendFoodMail(
      donar.email,
      {
        name: requesterName,
        phone: requesterPhone,

      }
    );

    res.json({
      message:"Food Request Sent & Email Delivered"
    });

  }catch(err){
    console.log("FOOD ERROR:",err);
    res.status(500).json({error:err.message});
  }
};


const updateFood = async (req,res)=>{
  try{

    const food = await Food.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new:true }
    );

    res.json({
      message:"Food Updated",
      food
    });

  }catch(err){
    res.status(500).json({message:"Error updating food"});
  }
};



const deleteFood = async (req,res)=>{
  try{

    await Food.findByIdAndDelete(req.params.id);

    res.json({
      message:"Food Deleted"
    });

  }catch(err){
    res.status(500).json({message:"Error deleting food"});
  }
};


module.exports = {
  addFood,
  getFoods,
  requestFood,
  completeFood,
  updateFood,
  deleteFood
};