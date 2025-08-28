import {Link} from 'react-router-dom'
import './SignLogin.css'
export default function Signup(){
    return (
        <div className="main-container">
            <div className="Login-signup">
                <h1>
                    SignUp
                </h1>
                <div className="input-fields">
                    <input type="text" placeholder="Your Name" />
                    <input type="email" placeholder="Email address"/>
                    <input type="password" placeholder="Password" />
                </div>
                <button>Continue</button>
                <p>Already have a account? <Link to='/login' ><span>Login here</span> </Link></p>
            </div>
        </div>
    )
}