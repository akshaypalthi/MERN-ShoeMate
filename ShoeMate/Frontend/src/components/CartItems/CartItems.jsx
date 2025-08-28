import './CartItems.css'
import { useContext } from 'react'
import { ShopContext } from '../../Context/ShopContext.jsx'
import { useNavigate } from 'react-router-dom';

export default function CartItems() {

    const navigate = useNavigate();
    const handleCheckout = () => {
        navigate('/checkout');
    };

    const { Allproducts, removeFromCart, cart } = useContext(ShopContext);

    return (
        <div className="cart-items">
            <div className="cart-item-menu">
                <p>Product</p>
                <p>Title</p>
                <p>Price</p>
                <p>Quantity</p>
                <p>Total</p>
                <p>Remove</p>
            </div>
            <hr />

            {Object.values(cart).some(count => count > 0) ? (
                Allproducts.map((e) => {
                    if (cart[e.id] > 0) {
                        return (
                            <div key={e.id} className="cart-item">
                                <img src={e.image} alt={e.title} />
                                <p>{e.description}</p>
                                <p>{e.Newprice}</p>
                                <p>{cart[e.id]}</p>
                                <p>{e.Newprice * cart[e.id]}</p>
                                <button onClick={() => removeFromCart(e.id)}>X</button>
                            </div>
                        );
                    }
                })
            ) : (
                <p className="empty-cart-message">Your cart is empty.</p>
            )}

            {Object.values(cart).some(count => count > 0) && (
                <div className="cart-summary">
                    <hr />
                    <p>Subtotal Items: {Object.values(cart).reduce((total, quantity) => total + quantity, 0)}</p>
                    <p>Subtotal Cost: Rs.
                        {Allproducts.reduce((total, product) => total + (product.Newprice * (cart[product.id] || 0)), 0).toFixed(2)}
                    </p>
                    <div className="promo-code">
                        <input type="text" placeholder="Enter promo code" />
                        <button>Submit</button>
                    </div>
                    <button className="checkout-button" onClick={handleCheckout} >Checkout</button>
                </div>
            )}
        </div>


    )
}