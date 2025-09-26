import { Heart, ShoppingCart } from "lucide-react"

const ProductCard = ({ product }) => {
  console.log(product.images);
  
  return (
    <div className="group relative min-w-[280px] w-80">
      <div className="backdrop-blur-xl bg-white/10 rounded-3xl border border-white/20 p-6 shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2 hover:bg-white/15">
        {/* Product Image */}
        <div className="relative mb-4 overflow-hidden rounded-2xl bg-white/5">
          <img
            src={product.images[0] || "/modern-black-backpack.jpg"}
            alt={product.name}  
            className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <button className="absolute top-3 right-3 p-2 bg-white/20 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white/30">
            <Heart className="w-4 h-4 text-white" />
          </button>
          {/* Sale badge */}
          <div className="absolute top-3 left-3 bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
            Sale
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-3">
          <div>
            <h3 className="text-white font-semibold text-lg group-hover:text-orange-400 transition-colors duration-300">
              {product.name}
            </h3>
            <p className="text-gray-400 text-sm">{product.category}</p>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-white font-bold text-xl">{"$"+product.price}</span>
              <span className="text-gray-500 line-through text-sm">{product.price}</span>
            </div>
            <button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 p-2 rounded-xl transition-all duration-300 transform hover:scale-110">
              <ShoppingCart className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
