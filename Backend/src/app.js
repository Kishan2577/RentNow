import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';

const app = express();

// app.use(helmet());
app.use(cors({
  origin: true, // set to specific origin(s) in production
  credentials: true
}));
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));


app.use("/api/v1/auth",authRoutes);

app.use("/api/v1",productRoutes);

app.use("/run",(req,res)=>{
    res.status(200).json({status : "ok"});
})


app.use((req, res) => res.status(404).json({ message: "Not Found" }));

export default app;