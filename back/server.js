require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const routes = require("./routes");
const initData = require("./initData");
const cors = require("cors");

const app = express();

app.use(cors({
  origin: "http://localhost:5173", 
  credentials: true
}));
app.use(express.json());
app.use("/api", routes);

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB connected");
    await initData(); // Création admin si nécessaire
    app.listen(5000, () => console.log("Server running on port 5000"));
  })
  .catch(err => console.error(err));
