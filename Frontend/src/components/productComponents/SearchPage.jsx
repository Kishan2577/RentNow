"use client"

import { useEffect, useState } from "react"
import SearchBar from "./SearchBar"
import FilterSidebar from "./FilterSidebar"
import ItemGrid from "./ItemGrid"
import Pagination from "./Pagination"




export default function SearchPage() {
  useEffect(()=>{

    const fetchallproducts = async ()=>{

      try{

        const allproducts = await fetch("http://localhost:4000/api/v1/allProduct",
          {
            method: "GET",
            headers: {
            "Content-Type": "application/json",
          },
          }
        )

        const data = await allproducts.json();
        console.log(data);
        
        setItems(data.allproducts);
      }
      catch(error)
      {
        console.log(error);
        
      }
    }


    fetchallproducts()

  },[])

  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [priceRange, setPriceRange] = useState([0, 200])
  const [sortBy, setSortBy] = useState("relevance")
  const [currentPage, setCurrentPage] = useState(1)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [items,setItems] = useState([])

  const filteredItems = items.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory
    const matchesPrice = item.price >= priceRange[0] && item.price <= priceRange[1]
    return matchesSearch && matchesCategory && matchesPrice
  })

  

  const sortedItems = [...filteredItems].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price
      case "price-high":
        return b.price - a.price
      case "rating":
        return b.rating - a.rating
      case "newest":
        return b.id - a.id
      default:
        return 0
    }
  })

  const itemsPerPage = 6
  const totalPages = Math.ceil(sortedItems.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedItems = sortedItems.slice(startIndex, startIndex + itemsPerPage)

  return (
    <div className="min-h-screen bg-gray-900">

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-4 text-balance">Find Your Perfect Rental</h1>
          <p className="text-gray-400 text-lg">Discover thousands of items available for rent in your area</p>
        </div>

        <SearchBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          sortBy={sortBy}
          setSortBy={setSortBy}
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        />

        <div className="flex gap-8 mt-8">
          <FilterSidebar
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
          />

          <div className="flex-1">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-gray-400">
                Showing {paginatedItems.length} of {filteredItems.length} results
              </p>
            </div>

            <ItemGrid items={paginatedItems} />

            {totalPages > 1 && (
              <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
