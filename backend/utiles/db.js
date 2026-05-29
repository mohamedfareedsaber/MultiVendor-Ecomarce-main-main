const mongoose = require("mongoose");

module.exports.dbConnect = async () => {
  const mode = process.env.NODE_ENV || "development";
  try {
    if (mode === "production") {
      await mongoose.connect(
        process.env.DB_PRODUCTION_URL ||
          "mongodb://admin:admin@ac-o6tidhh-shard-00-00.vztbnqv.mongodb.net:27017,ac-o6tidhh-shard-00-01.vztbnqv.mongodb.net:27017,ac-o6tidhh-shard-00-02.vztbnqv.mongodb.net:27017/?ssl=true&replicaSet=atlas-qesw8o-shard-0&authSource=admin&appName=Cluster0",
        {
          useNewUrlParser: true,
          useUnifiedTopology: true,
        }
      );
      console.log("Production database connected....");
    } else {
      await mongoose.connect(
        process.env.DB_LOCAL_URL ||
          "mongodb://admin:admin@ac-o6tidhh-shard-00-00.vztbnqv.mongodb.net:27017,ac-o6tidhh-shard-00-01.vztbnqv.mongodb.net:27017,ac-o6tidhh-shard-00-02.vztbnqv.mongodb.net:27017/?ssl=true&replicaSet=atlas-qesw8o-shard-0&authSource=admin&appName=Cluster0",
        {
          useNewUrlParser: true,
          useUnifiedTopology: true,
        }
      );
      console.log("Local database connected....");
    }
  } catch (error) {
    console.log("DB connection error:", error.message);
  }
};