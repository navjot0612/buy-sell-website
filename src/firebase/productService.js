import { collection, addDoc, getDocs } from "firebase/firestore"
import { db } from "./firebase"

// Save product
export const addProductToDB = async (product) => {
  await addDoc(collection(db, "products"), product)
}

// Get products
export const getProductsFromDB = async () => {
  const snapshot = await getDocs(collection(db, "products"))

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }))
}