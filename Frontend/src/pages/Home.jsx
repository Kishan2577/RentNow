import Navbar from "../components/NavbarComponents/Navbar.jsx";
import Hero from "../components/homeComponents/Hero.jsx"
import ProductShowcase from "../components/homeComponents/ProductShowcase.jsx"
import Features from "../components/homeComponents/Features.jsx"
import Categories from "../components/homeComponents/Categories.jsx"


const Home = ()=>{
    
    
    
    
    return(
        <>
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="relative">
        {/* Background blur effects */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <Hero />
        <ProductShowcase />
        <Features />
        <Categories />
      </div>
    </div>
        </>
    )
}


export default Home;