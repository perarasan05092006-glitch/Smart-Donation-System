const router = require("express").Router();

const {
  registerDonor,
  getDonors,
  acceptRequest,
  deleteDonor,
  updateDonor
} = require("../controllers/donorController");
router.put("/update/:id", updateDonor);
router.post("/register",registerDonor);
router.get("/all",getDonors);
router.put("/accept/:id",acceptRequest);
router.delete("/delete/:id", deleteDonor);
module.exports = router;