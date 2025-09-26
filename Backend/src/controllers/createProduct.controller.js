import productSchema from "../models/productSchema.js";
const createProduct = async (req,res) =>{

     try {

    if(!req.body)
    {
        return res.status(400).json({
            success: false,
            message: "Request body empty"
        });
    }
    const { product_id, name, price,images, category, rating,reviews,location,description,features,specifications,availability,host,policies} = req.body;
    console.log(name,host.name);
    

    // 2️⃣ Input validation
    if (!product_id || !name || !price) {
      return res.status(400).json({
        success: false,
        message: "Product Name, price and Owner name  are required fields.",
      });
    }

    if (typeof price !== "number" || price <= 0) {
      return res.status(400).json({
        success: false,
        message: "Price must be a positive number.",
      });
    }

    // 3️⃣ Create product object
    const product = new productSchema({
      product_id,
      name, 
      price,
      images, 
      category,
      rating,
      reviews,
      location,
      description,
      features,
      specifications,
      availability,
      host,
      policies
    });

    // 4️⃣ Save to DB
    await product.save();

    return res.status(201).json({
      success: true,
      message: "Product created successfully.",
    });

  } catch (error) {
    console.error("Error creating product:", error);

    // 5️⃣ Handle Mongoose validation errors
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Invalid data provided.",
        errors: error.errors,
      });
    }

    // 6️⃣ Handle duplicate key error (e.g., unique fields clash)
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Duplicate value detected.",
        field: error.keyValue,
      });
    }

    // 7️⃣ Catch-all for unexpected errors
    return res.status(500).json({
      success: false,
      message: "Internal Server Error. Please try again later.",
    });
  }
}

export default createProduct;