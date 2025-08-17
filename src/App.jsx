import { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import './App.css'

function App() {
  const [cart, setCart] = useState([]);

  function addToCart(product) {
    setCart(prev => [...prev, product]);
  }

  return (
    <>
      <Navbar />
      <Outlet context={{ cart, addToCart }} />
    </>
  );
}

export default App;
