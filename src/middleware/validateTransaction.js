export function validateTransaction(req, res, next) {
  const { sender, recipient, batchId, weightKg } = req.body ?? {};

  if (typeof sender !== "string" || sender.trim() === "") {
    return res.status(400).json({
      error: "Sender is required and must be a non-empty string.",
    });
  }

  if (typeof recipient !== "string" || recipient.trim() === "") {
    return res.status(400).json({
      error: "Recipient is required and must be a non-empty string.",
    });
  }

  if (typeof batchId !== "string" || batchId.trim() === "") {
    return res.status(400).json({
      error: "Batch ID is required and must be a non-empty string.",
    });
  }

  if (
    typeof weightKg !== "number" ||
    !Number.isFinite(weightKg) ||
    weightKg <= 0
  ) {
    return res.status(400).json({
      error: "Weight must be a positive number.",
    });
  }

  next();
}
