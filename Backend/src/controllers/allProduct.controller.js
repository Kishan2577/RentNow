import productSchema from "../models/productSchema.js";

const allProduct = async (req,res)=>{

    try {


    const allproducts = await productSchema.find();
    console.log(allproducts[0].product_name);


    return res.status(200).json({
        status : true,
        message : "All products",
        allproducts 
    });

    }catch(err)
    {
        console.log(err);
    }   


}



export default allProduct;