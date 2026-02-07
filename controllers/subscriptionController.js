const Subscription = require("../models/subscription");

exports.createSubscription = async (req, res) => {
  try {
    const { userId, plan, endDate } = req.body;

    if (!userId || !plan || !endDate) {
      return res.status(400).json({ message: "All fields required" });
    }

    const subscription = await Subscription.create({
      userId,
      plan,
      endDate,
      status: "active",
      startDate: new Date(), // ⭐ important
    });

    res.status(201).json({
      success: true,
      message: "Subscription created",
      data: subscription,
    });
  } catch (error) {
    console.log("hello");
  }
};

exports.getSubscription = async (req, res) => {
  try {
    const { userId } = req.params;

    const subscription = await Subscription.findOne({
      where: { userId },
    });

    if (!subscription) {
      return res.status(404).json({ message: "No subscription found" });
    }

    res.status(200).json({ success: true, data: subscription });
  } catch (error) {
    console.log("ACTUAL ERROR 👉", error);
    res.status(500).json({ message: "internal error" });
  }
};

exports.updatePlan = async (req, res) => {
  try {
    const { id } = req.params;
    const { plan } = req.body;

    const subscription = await Subscription.findByPk(id);
    if (!subscription) {
      return res.status(404).json({ message: "Subscription not found" });
    }

    subscription.plan = plan;
    await subscription.save();

    res.status(200).json({
      success: true,
      message: "Plan updated",
      data: subscription,
    });
  } catch (error) {
    console.log("ACTUAL ERROR 👉", error);
    res.status(500).json({ message: "internal error" });
  }
};

exports.cancelSubscription = async (req, res) => {
  try {
    const { id } = req.params;

    const subscription = await Subscription.findByPk(id);
    if (!subscription) {
      return res.status(404).json({ message: "Subscription not found" });
    }

    subscription.status = "cancelled";
    await subscription.save();

    res.status(200).json({ message: "Subscription cancelled" });
  } catch (error) {
    console.log("ERROR 👉", error);
    res.status(500).json({ message: "internal error" });
  }
};

// run daily (cron job idea)
const expireSubscriptions = async () => {
  await Subscription.update(
    { status: "expired" },
    {
      where: {
        endDate: { [Op.lt]: new Date() },
        status: "active",
      },
    },
  );
};
