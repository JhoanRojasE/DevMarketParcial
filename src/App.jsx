import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import Toast from "./ui/Toast";

import Home from "./screens/Home";
import Products from "./screens/Products";
import Contact from "./screens/Contact";
import Cart from "./screens/Cart";

export default function App() {

  // Cargar carrito desde localStorage al iniciar
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Estado para la notificacion
  const [notification, setNotification] = useState("");

  // Guardar carrito en localStorage cada vez que cambie
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Funcion para mostrar la notificacion
  const showToast = (text) => {
    setNotification(text);
    setTimeout(() => setNotification(""), 2000);
  };

  // Funcion para agregar productos al carrito
  const handleAddToCart = (product) => {
    const exist = cart.find((item) => item.id === product.id);

    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }

    showToast("Producto agregado al carrito 😊");
  };

  // Aumentar cantidad
  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, qty: item.qty + 1 }
          : item
      )
    );
  };

  // Disminuir cantidad
  const decreaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id && item.qty > 1
          ? { ...item, qty: item.qty - 1 }
          : item
      )
    );
  };

  // Eliminar producto
  const removeProduct = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  return (
    <BrowserRouter>
      <MainLayout cartCount={cart.length}>
        <Routes>

          <Route path="/" element={<Home />} />

          <Route
            path="/products"
            element={<Products onAddToCart={handleAddToCart} />}
          />

          <Route path="/contact" element={<Contact />} />

          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                increaseQty={increaseQty}
                decreaseQty={decreaseQty}
                removeProduct={removeProduct}
              />
            }
          />

        </Routes>

        {notification && <Toast message={notification} />}

      </MainLayout>
    </BrowserRouter>
  );
}





// Browser -> Permite navegar sin recargar la pagina
// Routes -> Contenedor de las rutas
// MainLayout -> Envuelve cada pantalla
// Cada vez que se agrega un producto setCart([...cart, product]); -> Agregar un nuevo elemento al arreglo