require("dotenv").config();

const connectDB = require("./db/connect");
const prodect = require("./models/product");
const allProdect = require("./products.json");

const start = async () => {
  try {
    await connectDB(process.env.URL_DB);

    // delete all DB
    await prodect.deleteMany();

    await prodect.create(allProdect);
    console.log("yess ....");

    process.exit(0);
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

start();
