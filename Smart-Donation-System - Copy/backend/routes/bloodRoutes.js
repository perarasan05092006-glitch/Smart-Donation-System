const router = require("express").Router();

const {
  addBloodRequest,
  getBloodRequests,
  deleteBloodRequest,
  updateBloodRequest,
  helpBloodRequest
} = require("../controllers/bloodController");

router.post("/add",addBloodRequest);
router.get("/all",getBloodRequests);
router.delete("/delete/:id",deleteBloodRequest);
router.put("/update/:id", updateBloodRequest);
router.delete("/delete/:id", deleteBloodRequest);
router.put("/help/:id", helpBloodRequest);
module.exports = router;