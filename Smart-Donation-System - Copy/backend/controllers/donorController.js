const Donor = require("../models/Donor");



exports.registerDonor = async (req,res)=>{
  try{

    const donor = await Donor.create({
      ...req.body,
      userId:req.body.userId,
      available:true
    });

    res.json({
      message:"Donor Registered Successfully",
      donor
    });

  }catch(err){
    res.status(500).json({error:err.message});
  }
};




exports.getDonors = async (req,res)=>{
  try{

    const donors = await Donor.find({
      available:true
    }).sort({createdAt:-1});

    res.json(donors);

  }catch(err){
    res.status(500).json({error:err.message});
  }
};




exports.acceptRequest = async (req,res)=>{
  try{

    const donor = await Donor.findByIdAndUpdate(
      req.params.id,
      { available:false },
      { new:true }
    );

    res.json({
      message:"Donor Assigned",
      donor
    });

  }catch(err){
    res.status(500).json({error:err.message});
  }
};




exports.updateDonor = async (req,res)=>{
  try{

    const donor = await Donor.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new:true }
    );

    res.json({
      message:"Donor Updated Successfully",
      donor
    });

  }catch(err){
    res.status(500).json({error:err.message});
  }
};




exports.deleteDonor = async (req,res)=>{
  try{

    await Donor.findByIdAndDelete(req.params.id);

    res.json({
      message:"Donor Deleted"
    });

  }catch(err){
    res.status(500).json({error:err.message});
  }
};