import { useEffect, useMemo, useState } from "react";

const ShoppingCart = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || [];
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // fetch product data
  useEffect(() => {
    const fetchApi = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await fetch("https://dummyjson.com/products?limit=8");
        if (!response.ok) {
          throw new Error("Error fetching products data");
        }
        const data = await response.json();
        setProducts(data.products);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchApi();
  }, []);

  // persist cart
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const handleAddToCart = (product) => {
    setCart((prevCart) => {
      const existingCart = prevCart.find((item) => item.id === product.id);

      if (existingCart) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [
        ...prevCart,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          quantity: 1,
        },
      ];
    });
  };

  const handleRemoveItem = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const handleIncrease = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  const handleDecrease = (id) => {
    setCart((prevCart) =>
      prevCart.flatMap((item) => {
        if (item.id !== id) return item;

        if (item.quantity === 1) return [];
        return { ...item, quantity: item.quantity - 1 };
      }),
    );
  };

  const totalPrice = useMemo(() => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  }, [cart]);

  return (
    <div>
      <div>
        <h1>Product List</h1>
        <div>
          {loading && <p>Loading...</p>}
          {error && <p>Error: {error}</p>}
          {!loading && !error && (
            <ul>
              {products.map((product) => (
                <li key={product.id} style={{ marginBottom: "5px" }}>
                  {product.title} - {product.price}{" "}
                  <button onClick={() => handleAddToCart(product)}>
                    Add to Cart
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div>
        <h2>Cart</h2>
        <div>
          {cart.length === 0 && <p>Cart is empty.</p>}
          {cart.map((item) => (
            <li key={item.id} style={{ marginBottom: "5px" }}>
              {item.title} | ${item.price}{" "}
              <button onClick={() => handleDecrease(item.id)}>-</button>{" "}
              {item.quantity}{" "}
              <button onClick={() => handleIncrease(item.id)}>+</button> $
              {(item.price * item.quantity).toFixed(2)}{" "}
              <button onClick={() => handleRemoveItem(item.id)}>Remove</button>
            </li>
          ))}
          {cart.length > 0 && <h3>Total: ${totalPrice.toFixed(2)}</h3>}
        </div>
      </div>
    </div>
  );
};

export default ShoppingCart;
