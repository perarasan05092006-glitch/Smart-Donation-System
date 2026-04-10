const router = require("express").Router();
const { getDashboardData } = require("../controllers/dashboardController");

router.get("/:userId", getDashboardData);

module.exports = router;