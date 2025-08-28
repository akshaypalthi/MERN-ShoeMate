import { useParams } from "react-router"
import { useContext } from "react"
import { ShopContext } from '../../Context/ShopContext'
import ProductDetails from '../../components/ProductDetails/ProductDetails.jsx'
import RelatedProduct from "../../components/RelatedProducts/RelatedProduct.jsx"

export default function Product(){
    const { productid } = useParams();
    const {Allproducts: products} = useContext(ShopContext);
    const reqProduct = products.find((e)=> e.id === Number(productid))
    return (
        <>
        <ProductDetails Product={reqProduct}/>
        <RelatedProduct />
        </>
    )
}