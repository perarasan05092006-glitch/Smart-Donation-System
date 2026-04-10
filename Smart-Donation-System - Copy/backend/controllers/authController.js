const User = require("../models/User");


exports.register = async (req, res) => {

  try {

    const { firstName, lastName, email, password,phone} = req.body;

    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const newUser = new User({
      firstName,
      lastName,
      email,
      password,
      phone
    });

    await newUser.save();

    res.status(201).json({
      message: "User Registered Successfully"
    });

  } catch (error) {
    res.status(500).json(error);
  }

};

exports.login = async (req,res)=>{
try{

const { email, password } = req.body;

if(!email || !password){
return res.status(400).json({message:"All fields required"});
}

const user = await User.findOne({ email });

if(!user){
return res.status(400).json({message:"User not found"});
}

if(user.password !== password){
return res.status(400).json({message:"Invalid password"});
}

res.json({
message:"Login Success",
user,
token:"dummy"
});

}catch(err){
res.status(500).json({message:"Server error"});
}
};

