import { Routes, Route } from "react-router-dom"
import Home from "./pages/home"
import Sell from "./pages/Sell"
import Login from "./pages/Login"
import ProtectedRoute from "./components/ProtectedRoute"

function App() {
  return (
      <Routes>
        <Route
  path="/"
  element={
    <ProtectedRoute>
      <Home />
    </ProtectedRoute>
  }
/>
<Route
  path="/sell"
  element={
    <ProtectedRoute>
      <Sell />
    </ProtectedRoute>
  }
/>
        <Route path="/login" element={<Login />} />
      </Routes>
  )
}

export default App