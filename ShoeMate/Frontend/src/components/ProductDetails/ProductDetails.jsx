import Star from '/images/Full-Star.png'
import Halfstar from '/images/Half-Star.png'
import { useContext } from 'react'
import { ShopContext } from '../../Context/ShopContext.jsx'
import './ProductDetails.css'

export default function ProductDetails(props) {
    const { Product } = props
    const { addToCart } = useContext(ShopContext);
    return (
        <div className="details-container">
            <div className="product-left">
                <div className="img-list">
                    <img src={Product.image} alt="" />
                    <img src={Product.image} alt="" />
                    <img src={Product.image} alt="" />
                    <img src={Product.image} alt="" />
                    <img src={Product.image} alt="" />
                </div>
                <div className="diplay-img">
                    <img src={Product.image} alt="" />
                </div>
            </div>
            <div className="product-right">
                <h1>{Product.description}</h1>
                <div className="start-icon-list">
                    <img src={Star} alt="" />
                    <img src={Star} alt="" />
                    <img src={Star} alt="" />
                    <img src={Star} alt="" />
                    <img src={Halfstar} alt="" />
                </div>
                <div className="price-list">
                    <div className="old-price">
                        Rs.{Product.Oldprice}
                    </div>
                    <div className="new-price">
                        Rs. {Product.Newprice}
                    </div>
                </div>
                <div className="Sizes">
                    <h1>Select size</h1>
                    <div >S</div>
                    <div >M</div>
                    <div >XL</div>
                    <div >XXL</div>
                </div>
                <button onClick={() => addToCart(Product.id)}>ADD TO CART</button>
            </div>
        </div>
    )
}