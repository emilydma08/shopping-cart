import { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import Products from './components/Products';
import './App.css'


function Shop() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useOutletContext(); // get function from App

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch('https://fakestoreapi.com/products');
        const data = await res.json();
        const productCards = data.map(({ id, title, price, image }) => ({
          id, 
          img: image,
          name: title,
          cost: price
        }));
        setProducts(productCards);
      } catch (err) {
        console.error("Error fetching product images:", err);
      }
    }

    fetchProducts();
  }, []);

  return (
    <Products
      productList={products}
      onProductClick={(id) => {
        const clickedProduct = products.find(p => p.id === id);
        addToCart(clickedProduct);
      }}
    />
  );
}

export default Shop;
