import { useOutletContext } from 'react-router-dom';
import './App.css'


function Cart() {
  const { cart } = useOutletContext();

  if (cart.length === 0) {
    return <p>Your cart is empty.</p>;
  }

  return (
    <div className="cart">
      <h2>Your Cart</h2>
      <div className="cart-list">
      {cart.map(item => (
        <div className="cart-item" key={item.id}>
          <img src={item.img} alt={item.name} width={50} />
          <div className="cart-item-info">
            <p>{item.name}</p>
            <p>${item.cost}</p>
          </div>
        </div>
      ))}
      </div>
    </div>
  );
}

export default Cart;
