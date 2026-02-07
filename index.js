require("dotenv").config();
const express = require("express");
const subscriptionRoutes = require("./routes/subscriptionRoutes");
const sequelize = require("./config/db");

const app = express();

// middleware
app.use(express.json());

// routes
app.use("/api/subscription", subscriptionRoutes);

// database + server start
sequelize
  .sync()
  .then(() => {
    console.log("Database connected");
    app.listen(process.env.PORT, () => {
      console.log(`Server running on port ${process.env.PORT}`);
    });
  })
  .catch((error) => {
    console.log("Database connection failed", error);
  });
