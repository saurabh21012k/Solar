// autoappyRoutes.js
import express from "express";
const router = express.Router();

router.post("/chat-response", (req, res) => {
  const { userMessage, reply } = req.body;

  // handle the response from AutoAppy
  console.log("Reply received from AutoAppy:", reply);

  // you can also store this in DB, memory, or emit via socket
  res.status(200).json({ status: "Received" });
});

export default router;
