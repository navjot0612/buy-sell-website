import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { getProductsFromDB } from "../firebase/productService"
import { onAuthStateChanged, signOut } from "firebase/auth"
import { auth } from "../firebase/firebase"

function Home() { 
    const navigate = useNavigate()
    const [products, setProducts] =useState([])
    const [search, setSearch] = useState("")
    const [user, setUser] = useState(null)

    useEffect(() => {
        const fetchProducts = async () => {
          const data = await getProductsFromDB()
          setProducts(data)
        }
      
        fetchProducts()
      }, [])

      useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
          setUser(currentUser)
        })
      
        return () => unsubscribe()
      }, [])

      const handleLogout = async () => {
        await signOut(auth)
        alert("Logged out")
      }

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <div className="flex justify-between items-center px-6 py-4 bg-white shadow">
        <h2 className="text-xl font-bold">MarketHub</h2>

        <div className="space-x-4">
          <button className="px-4 py-2">Home</button>
          <button
  onClick={() => navigate("/sell")}
  className="px-4 py-2"
>
  Sell
</button>
{user ? (
  <button
    onClick={handleLogout}
    className="px-4 py-2 bg-red-500 text-white rounded"
  >
    Logout
  </button>
) : (
  <button
    onClick={() => navigate("/login")}
    className="px-4 py-2 bg-black text-white rounded"
  >
    Login
  </button>
)}
        </div>
      </div>

      {/* Title */}
      <h1 className="text-3xl font-bold text-center mt-8">
        Buy & Sell Marketplace
      </h1>

      <div className="flex justify-center mt-6">
  <input
    type="text"
    placeholder="Search products..."
    className="border p-2 rounded w-80"
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />
</div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">

      {products
  .filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  )
  .map((item) => (
          <div
            key={item.id}
            className="bg-white p-4 rounded shadow hover:shadow-lg transition"
          >
            <img
             src={item.image}
             alt={item.title}
             className="h-40 w-full object-cover rounded mb-3"
             />

            <h2 className="text-lg font-semibold">{item.title}</h2>
            <p className="text-gray-600">{item.location}</p>
            <p className="text-green-600 font-bold">{item.price}</p>
            <button
            onClick={() => navigate(`/product/${item.id}`)}
  className="mt-3 w-full bg-black text-white py-2 rounded"
>
  View Details
</button>
            

          </div>
        ))}

      </div>
    </div>
  )
}

export default Home
