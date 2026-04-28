import express from "express";
import Property from "../models/property.js";

const router = express.Router();

// GET ALL PROPERTIES
router.get("/all", async (req, res) => {
  const data = await Property.find();
  res.json(data);
});

// ADD PROPERTY
router.post("/add", async (req, res) => {
  const property = await Property.create(req.body);
  res.json(property);
});

export default router;