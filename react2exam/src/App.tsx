import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Navbar from "./components/Navbar";
import { CartProvider } from "./context/CartContext";
// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import Cart from "./pages/Cart";
// import { CartProvider } from "./context/CartContext";

function App() {
  return (
    // TODO: 
    // 1. Envolver con CartProvider
    // 2. Configurar BrowserRouter y Routes
    // 3. Añadir Navbar
    <BrowserRouter>
      <CartProvider>
      <Routes>
        <Route path="/" element={<Navbar />}>
          <Route index element={<Home />}></Route>
          <Route path="/cart" element={<Cart />}></Route>.
        </Route>
      </Routes>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;