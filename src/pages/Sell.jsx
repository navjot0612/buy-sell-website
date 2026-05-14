import { useState } from "react"
import { addProductToDB } from "../firebase/productService"

function Sell() {
  const [title, setTitle] = useState("")
  const [price, setPrice] = useState("")
  const [location, setLocation] = useState("")
  const [image, setImage] = useState("")

 

  const handleSubmit = async (e) => {
    e.preventDefault()
  
    const productData = {
      title,
      price,
      location,
      image,
    }
  
    await addProductToDB(productData)
  
    alert("Product saved to Firebase ✔")
  
    setTitle("")
    setPrice("")
    setLocation("")
    setImage("")
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold text-center mb-6">
        Sell Your Product
      </h1>

      <form
        onSubmit={handleSubmit}
        className="max-w-md mx-auto bg-white p-6 rounded shadow space-y-4"
      >

        <input
          type="text"
          placeholder="Product Title"
          className="w-full border p-2 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Price"
          className="w-full border p-2 rounded"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <input
          type="text"
          placeholder="Location"
          className="w-full border p-2 rounded"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <input
          type="text"
          placeholder="Image URL"
          className="w-full border p-2 rounded"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />

        <button
          type="submit"
          className="w-full bg-black text-white py-2 rounded"
        >
          Post Product
        </button>

      </form>
    </div>
  )
}

export default Sell