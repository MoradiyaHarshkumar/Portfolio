import asyncHandler from "../middleware/asyncHandler.js";
import Message from "../models/Message.js";
import sendEmail from "../utils/sendEmail.js";

const submitContactMessage = asyncHandler(async (req, res) => {
  const { name, email, message } = req.body;

  const savedMessage = await Message.create({ name, email, message });

  await sendEmail({
    fromName: name,
    fromEmail: email,
    message
  });

  res.status(201).json({
    message: "Message submitted successfully",
    id: savedMessage._id
  });
});

const getContactMessages = asyncHandler(async (_req, res) => {
  const messages = await Message.find({}).sort({ createdAt: -1 });
  res.status(200).json(messages);
});

export { submitContactMessage, getContactMessages };
