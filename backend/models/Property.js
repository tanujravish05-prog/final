import mongoose from "mongoose";

const propertySchema = new mongoose.Schema({
  title: String,
  price: Number,
  location: String,
  image: String,
  video: String,
});

export default mongoose.model("Property", propertySchema);