import productSchema from "../models/productSchema.js";


const getRentalById = async (req,res)=>{
    console.log("RENTAL PRODUCT");
    

    try{

        if(!req.body)
        {   
            res.status(400).json({
                success : false,
                message : "EMPTY REQUEST BODY"
            });
        }


        const {host_id} = req.body;
        console.log("USER ID = ",host_id);

        const allData = await productSchema.find({"host.host_id":host_id});
        console.log("HOST ID = ",host_id," PRODUCTS = ",allData);
        if(allData.length === 0)
        {
            res.status(404).json({
                status : false,
                message : "NO PRODUCTS FOR THIS HOST",
                data : []
            });
        }

        
        
        res.status(200).json({
            status : "success",
            data : allData
        });
    }
    catch(error)
    {
        console.log(error);
    }
}


export default getRentalById;