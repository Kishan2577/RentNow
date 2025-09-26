import { useEffect, useState } from "react"
import ProductCard from "./ProductCard"

const ProductShowcase = () => {

  const [products,setProducts] = useState([]);

  useEffect(()=>{
    

    const fetchAllProducts = async ()=>{
      try{
      const response = await fetch("http://localhost:4000/api/v1/allProduct",
          {
            method: "GET",
            headers: {
            "Content-Type": "application/json",
          },
          }
        )


        const data = await response.json();
        setProducts(data.allproducts);



  }
  catch(error)
  {
    console.log(error);
    
  }
}



    fetchAllProducts();
  },[])


  return (

    <section className="px-6 py-15">
      <div className="max-w-8xl mx-auto">
        <div className="flex overflow-x-auto space-x-6 pb-4">
          {products.map((product, index) => (
            <div key={product.id} className="animate-slide-in-left" style={{ animationDelay: `${index * 100}ms` }}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProductShowcase
