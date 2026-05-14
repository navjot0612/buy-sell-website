let products = [
    {
      id: 1,
      title: "iPhone 13",
      price: "₹45,000",
      location: "Itarsi",
    },
    {
      id: 2,
      title: "Gaming Laptop",
      price: "₹65,000",
      location: "Bhopal",
    },
  ]
  
  export const getProducts = () => products
  
  export const addProduct = (product) => {
    products = [
      ...products,
      { id: Date.now(), ...product }
    ]
  }