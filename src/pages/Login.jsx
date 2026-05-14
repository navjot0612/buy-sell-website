import { useState } from "react"
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth"

import { auth } from "../firebase/firebase"
import { useNavigate } from "react-router-dom"

function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLogin, setIsLogin] = useState(true)
  const navigate = useNavigate()

  const handleAuth = async (e) => {
    e.preventDefault()

    console.log("Button clicked")

    try {
      if (isLogin) {
        const userCredential = await signInWithEmailAndPassword(
          auth,
          email,
          password
        )
        
        const user = userCredential.user
        
        // fake token (simple hackathon method)
        localStorage.setItem("token", user.uid)
        
        alert("Login successful ✔")
        
        navigate("/")
      } else {
        await createUserWithEmailAndPassword(
          auth,
          email,
          password
        )

        alert("Account created ✔")
      }
    } catch (error) {
      console.log(error)
      alert(error.message)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <form
        onSubmit={handleAuth}
        className="bg-white p-6 rounded shadow w-80 space-y-4"
      >

        <h2 className="text-2xl font-bold text-center">
          {isLogin ? "Login" : "Signup"}
        </h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          className="w-full bg-black text-white py-2 rounded"
        >
          {isLogin ? "Login" : "Signup"}
        </button>

        <p
          className="text-center text-red-500 cursor-pointer text-xl"
          onClick={() => setIsLogin(!isLogin)}
        >
          {isLogin
            ? "Create new account"
            : "Already have an account?"}
        </p>

      </form>
    </div>
  )
}

export default Login
