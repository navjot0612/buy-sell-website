import { initializeApp } from "firebase/app"
import { getFirestore } from "firebase/firestore"
import { getAuth } from "firebase/auth"

console.log("Firebase file loaded ✔")

const firebaseConfig = {
  apiKey: "AIzaSyAsg6V18AVJrIPkyRN5Grw3ds3tQ7CQl0w",
  authDomain: "buy-sell-marketplace-a0a91.firebaseapp.com",
  projectId: "buy-sell-marketplace-a0a91",
  storageBucket: "buy-sell-marketplace-a0a91.firebasestorage.app",
  messagingSenderId: "108214008771",
  appId: "1:108214008771:web:c60a039eda7a2cabc15b76"
}

const app = initializeApp(firebaseConfig)

export const db = getFirestore(app)
export const auth = getAuth(app)
