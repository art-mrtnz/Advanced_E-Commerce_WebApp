
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity, clearCart } from '../redux/cartSlice';
import ProductModal from '../components/ProductModal';
import { useNavigate } from 'react-router-dom';

function Cart() {

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector((state) => state.cart.items);
  const [modalProduct, setModalProduct] = React.useState(null);

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2);

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  const handleQuantityChange = (id, quantity) => {
    if (quantity > 0) {
      dispatch(updateQuantity({ id, quantity }));
    }
  };

  const handleCheckout = () => {
    dispatch(clearCart());
    sessionStorage.removeItem('cart');
    navigate('/cart-confirmation', { state: { checkout: true } });
  };

  return (
    <div>
      <h2>Shopping Cart</h2>
      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <table style={{ width: '100%', marginBottom: 24 }}>
            <thead>
              <tr>
                <th>Image</th>
                <th>Title</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
                <th>Remove</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} style={{ cursor: 'pointer' }} onClick={() => setModalProduct(item)}>
                  <td>
                    <img src={item.image} alt={item.title} style={{ width: 50, height: 50, objectFit: 'contain' }} onClick={e => { e.stopPropagation(); setModalProduct(item); }} />
                  </td>
                  <td>{item.title}</td>
                  <td>${item.price}</td>
                  <td>
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onClick={e => e.stopPropagation()}
                      onChange={(e) => handleQuantityChange(item.id, Number(e.target.value))}
                      style={{ width: 50 }}
                    />
                  </td>
                  <td>${(item.price * item.quantity).toFixed(2)}</td>
                  <td>
                    <button onClick={e => { e.stopPropagation(); handleRemove(item.id); }}>Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ marginBottom: 16 }}>
            <strong>Total Items:</strong> {totalCount} <br />
            <strong>Total Price:</strong> ${totalPrice}
          </div>
          <button onClick={handleCheckout} style={{ padding: '8px 24px', fontSize: 16 }}>
            Checkout
          </button>
        </>
      )}
      {modalProduct && (
        <ProductModal product={modalProduct} onClose={() => setModalProduct(null)} />
      )}
    </div>
  );
}

export default Cart;
