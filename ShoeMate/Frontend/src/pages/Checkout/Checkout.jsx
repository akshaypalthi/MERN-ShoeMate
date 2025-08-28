import './Checkout.css';
import { useContext } from 'react'
import { ShopContext } from '../../Context/ShopContext.jsx'
export default function Checkout() {
    const { cart, Allproducts } = useContext(ShopContext);
    const subtotalItems = Object.values(cart).reduce((total, qty) => total + qty, 0);
    const subtotalCost = Allproducts.reduce((total, product) => total + (product.Newprice * (cart[product.id] || 0)), 0).toFixed(2);

    return (
        <div className="checkout-container">
            <div className="checkout-card">
                <h2>Order Summary</h2>
                <div className="checkout-details">
                    <p>Total Items: <span>{subtotalItems}</span></p>
                    <p>Total Cost: <span>Rs. {subtotalCost}</span></p>
                </div>
                <p className="delivery-message">Delivery in 4 working days! 🎉</p>
                <button className="confirm-order-button">Confirm Order</button>
            </div>
        </div>
    );
}
