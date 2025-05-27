
import Header from "./components/Header";
import Product from "./components/Product";
import Notification from "./components/Notification";
import { useState, useRef } from "react";

export default function App() {
  const [showNotif, setShowNotif] = useState(false);
  const notifTimeout = useRef(null);

  const handleAddToCart = () => {
    setShowNotif(true);
    if (notifTimeout.current) clearTimeout(notifTimeout.current);
    notifTimeout.current = setTimeout(() => setShowNotif(false), 5000);
  };

  return (
    <div>
      <Header title="Products App" />

      <Product
        name="Sample Product 1"
        price="29.99"
        description="This is a sample product description."
        onAddToCart={handleAddToCart}
      />

      <Product
        name="Sample Product 2"
        price="49.99"
        description="This is a sample product description."
        onAddToCart={handleAddToCart}
      />

      <Notification show={showNotif} message="Successfully added to cart!" />
    </div>
  );
}