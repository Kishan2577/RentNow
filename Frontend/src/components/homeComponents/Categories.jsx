import { Gamepad2, Monitor, FileText, Briefcase, MessageCircle, Network, ArrowRight } from "lucide-react"

const Categories = () => {
  const categories = [
    { icon: Gamepad2, name: "Gaming", color: "from-purple-500 to-pink-500" },
    { icon: Monitor, name: "Gadgets", color: "from-blue-500 to-cyan-500" },
    { icon: FileText, name: "Documents", color: "from-orange-500 to-red-500" },
    { icon: Briefcase, name: "Office", color: "from-green-500 to-emerald-500" },
    { icon: MessageCircle, name: "Food", color: "from-yellow-500 to-orange-500" },
    { icon: Network, name: "Network", color: "from-indigo-500 to-purple-500" },
  ]

  return (
    <section className="px-6 py-16">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-white font-bold text-3xl mb-2">Explore</h2>
            <h3 className="text-white font-bold text-3xl">Our Categories</h3>
          </div>
          <button className="hidden md:flex items-center space-x-2 text-orange-400 hover:text-orange-300 transition-colors duration-300">
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category, index) => (
            <div key={index} className="animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
              <div
                className={`group cursor-pointer transition-all duration-500 transform hover:-translate-y-2 ${
                  category.active ? "scale-105" : ""
                }`}
              >
                <div
                  className={`backdrop-blur-xl ${
                    category.active ? "bg-gradient-to-r from-orange-500 to-red-500" : "bg-white/10 hover:bg-white/15"
                  } rounded-2xl border border-white/20 p-6 shadow-2xl hover:shadow-3xl transition-all duration-500 text-center`}
                >
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 ${
                      category.active ? "bg-white/20" : `bg-gradient-to-r ${category.color}`
                    } rounded-xl mb-4 transition-all duration-300 group-hover:scale-110`}
                  >
                    <category.icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-white font-semibold text-sm">{category.name}</h4>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile View All button */}
        <div className="md:hidden mt-8 text-center">
          <button className="flex items-center space-x-2 text-orange-400 hover:text-orange-300 transition-colors duration-300 mx-auto">
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  )
}

export default Categories
