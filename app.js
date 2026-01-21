require("dotenv").config();
require("express-async-errors");

const express = require("express");
const app = express();
const errorHandlerMiddleware = require("./middleware/error-handler");
const notFound = require("./middleware/not-found");
const connectDB = require("./db/connect");
const productsRout = require("./routes/products");

// middleware
app.use(express.json());

// router

app.get("/", (req, res) => {
  res.send("<h1>hallo <a href='api/v1/products'>link</a></h1>");
});

app.use("/api/v1/products", productsRout);

app.use(errorHandlerMiddleware);
app.use(notFound);

const start = async () => {
  try {
    await connectDB(process.env.URL_DB);
    app.listen(
      process.env.PORT || 3000,
      console.log(
        `server start in port ${process.env.PORT} and server started...`
      )
    );
  } catch (error) {
    console.log(error);
  }
};
start();
