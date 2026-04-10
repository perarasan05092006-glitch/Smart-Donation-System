const router = require("express").Router();

const {
  addFood,
  getFoods,
  requestFood,
  completeFood,
  updateFood,
  deleteFood
} = require("../controllers/foodController");

router.put("/request/:id", requestFood);
router.post("/add",addFood);
router.get("/all",getFoods);
router.put("/request/:id",requestFood);
router.put("/update/:id", updateFood);
router.delete("/delete/:id", deleteFood);
router.put("/complete/:id", completeFood);
module.exports = router;