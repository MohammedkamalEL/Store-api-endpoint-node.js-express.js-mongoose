const prodect = require("../models/product");

const getAllproducts = async (req, res) => {
  const { featured, company, name, sort } = req.query;
  const queryPrams = {};
  if (featured) {
    queryPrams.featured = featured;
  }
  if (company) {
    queryPrams.company = company;
  }
  if (name) {
    queryPrams.name = { $regex: name, $options: "i" };
  }
  // console.log("balbal", queryPrams);

  let result = prodect.find(queryPrams);

  if (sort) {
    // console.log(sort);
    const sortList = sort.split(",").join(" ");
    result = result.sort(sortList);
  }

  const page = Number(req.query.page) || 1;
  const Limit = Number(req.query.limit) || 10;
  const skip = (page - 1) * Limit;

  result = result.skip(skip).limit(Limit);

  const products = await result;

  res.status(200).json({ products, nbHabits: products.length });
};

const getAllproductsStatic = async (req, res) => {
  const prodects = await prodect
    .find({ price: { $gt: 30 } })
    .select("name price");
  res.status(200).json({ prodects, nbHabits: prodects.length });
};

module.exports = {
  getAllproducts,
  getAllproductsStatic,
};

// res.json({ msg: "hallo from router ", products });
