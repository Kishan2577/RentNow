import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { registerSchema, loginSchema } from "../utils/auth.validate.js";
import userSchema from "../models/userSchema.js";

const createToken = (payload) => {
  const secret = process.env.JWT_ACCESS_SECRET;
  const expiresIn = process.env.ACCESS_TOKEN_EXPIRES || "1d";
  console.log("KEY = ",secret);
  
  return jwt.sign(payload, secret, { expiresIn });
};

export const register = async (req, res) => {
//   const { error, value } = registerSchema.validate(req.body);
//   if (error) return res.status(400).json({ message: error.details[0].message });

  const {name, email, password, city, phone, address } = req.body;

  const existing = await userSchema.findOne({ email });
  if (existing) return res.status(409).json({ message: "Email already registered" });

  const user = await userSchema.create({name, email, password, city,phone,address});

  const token = createToken({ sub: user._id});

  res.status(201).json({
    user: { id: user._id, name: user.name, email: user.email },
    token
  });
};

export const login = async (req, res) => {
//   const { error, value } = loginSchema.validate(req.body);
//   if (error) return res.status(400).json({ message: error.details[0].message });

  const { email, password } = req.body;
  const user = await userSchema.findOne({ email });
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ message: "Invalid credentials" });

  const token = createToken({ sub: user._id, role: user.role });

  res.status(200).json({status:true,
    user: { id: user.main_id, name: user.name, email: user.email, role: user.role },
    token
  });
};
