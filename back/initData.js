const User = require("./models/User");

async function initData() {
  const admin = await User.findOne({ email: "admin@local.dev" });
  if (!admin) {
    await User.create({
      email: "admin@local.dev",
      password: "Admin@12345",
      role: "admin"
    });
    console.log("Admin user created: admin@local.dev / Admin@12345");
  } else {
    console.log("Admin already exists");
  }
}

module.exports = initData;
