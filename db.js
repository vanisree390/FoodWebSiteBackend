const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("✅ MongoDB Atlas connected successfully");
    console.log("Connected Database:", mongoose.connection.db.databaseName);

    const foodData = await mongoose.connection.db
      .collection("food_items")
      .find({})
      .toArray();

    const catData = await mongoose.connection.db
      .collection("foodCategory")
      .find({})
      .toArray();

    console.log("Food Items Count:", foodData.length);
    console.log("Food Category Count:", catData.length);

    global.food_items = foodData;
    global.foodCategory = catData;

  } catch (error) {
    console.log("❌ MongoDB connection error");
    console.log(error);
    process.exit(1);
  }
};

module.exports = connectDB;