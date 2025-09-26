import mongoose from "mongoose";
import { nanoid } from "nanoid";

const productSchema = new mongoose.Schema({
  product_id: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },

  images: [{ type: String }], // Array of image URLs/paths

  category: { type: String, required: true },
  rating: { type: Number, default: 0 },
  reviews: { type: Number, default: 0 },

  location: { type: String,required: true },

  description: { type: String,required: true },

  features: [{ type: String }], 

  specifications: {
    Brand: { type: String },
    Model: { type: String },
    Sensor: { type: String },
    Video: { type: String },
    Weight: { type: String },
    BatteryLife: { type: String },
  },

  availability: {
    startDate : {type : String},
    endDate : {type : String}
  },

  host: {
    name: { type: String, required: true },
    host_id: { type: String,default: () => nanoid(10),unique: true },
    avatar: { type: String },
    rating: { type: Number, default: 0 },
    reviews: { type: Number, default: 0 },
    responseTime: { type: String },
    joinedDate: { type: String }, // or Date if you want exact time
  },

  policies: {
    cancellation: { type: String },
    damage: { type: String },
    pickup: { type: String },
  },
}, { timestamps: true });


export default mongoose.model("Products",productSchema);