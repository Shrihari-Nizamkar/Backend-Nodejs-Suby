const dotenv = require("dotenv");
dotenv.config();

const jwt = require("jsonwebtoken");
const Vendor = require("../models/Vendor");

const verifyToken = async (req, res, next) => {
  const token = req.headers.token;

  if (!token) {
    return res.status(401).json({ error: "Token is required" });
  }

  try {
    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    console.log("decoded code :", decoded);
    const vendor = await Vendor.findById(decoded.vendorId);
    console.log("vendor details by decoding decoded.vendorId :", vendor);

    if (!vendor) {
      return res.status(404).json({ error: "Vendor not found" });
    }
    req.vendorId = vendor._id;
    //storing the vendor’s ID in the request so that the next route handler can access it easily.

    next();
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Invalid token" });
  }
};

module.exports = verifyToken;
