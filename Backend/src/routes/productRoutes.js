import express from "express";
import createProduct from "../controllers/createProduct.controller.js";
import allProduct from "../controllers/allProduct.controller.js";
import getRentalById from "../controllers/getRentalById.js";

const router = express.Router();


router.post("/createProduct",createProduct);

router.get("/allProduct",allProduct);

router.post("/getRentalProductById",getRentalById);




export default router;