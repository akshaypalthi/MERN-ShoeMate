import { Link, NavLink } from 'react-router-dom'
import { useContext } from 'react'
import { ShopContext } from '../../Context/ShopContext.jsx'
import './Navbar.css';

export default function Navbar() {
    const {getTotalItems} = useContext(ShopContext)
    return (
        <>
            <div className="navbar">

                <div className="img">
                    <NavLink to='/' >
                    <img src="/images/Shoe.png" alt="" className="shoe" />
                    </NavLink>
                    <p>ShoeMate</p>
                </div>
                <ul className="nav-menu" >
                    <li>
                        <NavLink to='/' className={({ isActive }) => (
                            isActive ? 'active' : ''
                        )}>
                            Shop
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to='/womens' className={({ isActive }) => (
                            isActive ? 'active' : ''
                        )}>
                            Womens
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to='/mens' className={({ isActive }) => (
                            isActive ? 'active' : ''
                        )}>Mens</NavLink>
                    </li>

                </ul>
                <div className="cart">
                    <Link to="/Signup">
                        <button className="login">Login</button>
                    </Link>
                    <Link to='/cart'>
                    <div className="cart-icon">
                    <img src="/images/cart.svg" alt="" className="cart" />
                    <p>{getTotalItems()}</p>
                    </div>
                    </Link>
                </div>
            </div>
        </>
    )
}