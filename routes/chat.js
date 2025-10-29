const express = require("express");
const router = express.Router();
const FAQ = require("../models/faq");

router.post("/", async (req, res) => {
  const userMsg = req.body.message.toLowerCase();
  const faq = await FAQ.findOne({ question: { $regex: userMsg, $options: "i" } });

  let botReply = faq ? faq.answer : "Sorry, I don't know that yet.";
  res.json({ reply: botReply });
});

module.exports = router;
