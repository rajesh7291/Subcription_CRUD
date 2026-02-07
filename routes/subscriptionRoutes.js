const express = require("express");
const controller = require("../controllers/subscriptionController");
const router = express.Router();

router.post("/", controller.createSubscription);
router.get("/:userId", controller.getSubscription);
router.put("/:id/plan", controller.updatePlan);
router.put("/:id/cancel", controller.cancelSubscription);

module.exports = router;
