const Food = require("../models/Food");
const Blood = require("../models/Blood");
const Donor = require("../models/Donor");

exports.getDashboardData = async (req, res) => {
  try {

    const userId = req.params.userId;
     console.log("Dashboard userId:",userId);

    const foods = await Food.find({ userId }).sort({ createdAt: -1 });

    const bloodRequests = await Blood.find({userId
}).sort({createdAt:-1});

    const donors = await Donor.find({ userId }).sort({ createdAt: -1 });

    res.json({
      foods,
      bloodRequests,
      donors,
      activities:[]
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};