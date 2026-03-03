const express = require("express");
const router = express.Router();
const Orders = require("../models/Orders");

router.post("/orderData", async (req, res) => {

  try {
    await Orders.create({
      email: req.body.email,
      order_data: req.body.order_data
    });

    res.json({ success: true });

  } catch (error) {
    console.error(error);
    res.json({ success: false });
  }
});
router.post("/myOrderData", async (req, res) => {

    try {
      const myData = await Orders.findOne({ email: req.body.email });
  
      if (!myData) {
        return res.json({ orderData: [] });
      }
  
      res.json({ orderData: myData.order_data });
  
    } catch (error) {
      console.error(error);
      res.json({ orderData: [] });
    }
  });

module.exports = router;