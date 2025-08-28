import { createContext , useState} from 'react';
import Allproducts from '../assets/Allproducts/Allproducts.js'

export const ShopContext = createContext(null);

const getDefaultCart = ()=>{
    let cart = {};
    for (let i=0; i<Allproducts.length+1; i++){
        cart[i] = 0
    }
    return cart;
}

const ShopContextProvider = (props)=>{
    const [cart, setCart] = useState(getDefaultCart())
    
    const addToCart = (itemId)=>{
        setCart((prev)=>({...prev,[itemId]:prev[itemId]+1}))
    }
    const removeFromCart = (itemId)=>{
        setCart((prev)=>({...prev,[itemId]:prev[itemId]-1}))
    }
    const getTotalItems = ()=>{
        let total = 0;
        for (let i in cart){
            if(cart[i]>0){
                total += cart[i]
            }
        }
        return total;
    }
    
    const value = {Allproducts , cart , addToCart , removeFromCart , getTotalItems}

    return (
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>
    )
}

export default ShopContextProvider