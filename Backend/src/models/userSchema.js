import mongoose from "mongoose";
import bcrypt from "bcrypt";
import { nanoid } from "nanoid";
const userSchema = new mongoose.Schema({
  main_id: {
    type: String,
    default: () => nanoid(10), 
    unique: true,
  },
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  city: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  },
  address :{
    type : String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});


userSchema.methods.matchPassword = async function(current_pass){
    return await bcrypt.compare(current_pass,this.password);
}

export default mongoose.model("User", userSchema);
