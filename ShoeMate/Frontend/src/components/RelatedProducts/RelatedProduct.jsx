import { useContext } from 'react'
import { ShopContext } from '../../Context/ShopContext.jsx'
import Items from '../Items/Items.jsx'
import './RelatedProducts.css'

export default function RelatedProducts() {
    const {Allproducts: products} = useContext(ShopContext);
    return (
        <div className="related-products">
            <h2>Related Products</h2>
            <hr />
            <div className="related-items">
                {products.sort(() => 0.5 - Math.random()).slice(0, 4).map((item, id) => (
                    <Items
                        key={id}
                        id={item.id}
                        Name={item.description}
                        oldPrice={item.Oldprice}
                        newPrice={item.Newprice}
                        img={item.image}
                        title={item.title}
                    />
                ))}

            </div>
        </div>
    )
}