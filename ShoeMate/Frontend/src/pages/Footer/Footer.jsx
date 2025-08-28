import './Footer.css'

export default function Newsetter() {
    return (
        <div className="newsetter">
            <div className="gmail">
                <h1>Get all the exclusive offer to your </h1>
                <img src="/images/Email.svg" alt="" />
            </div>
            <p className='p'>Subcribe to our <b><i>ShoeMate</i></b> and stay updated</p>
            <div className="input">
                <input type="email" placeholder="Enter your email" />
                <button>Subscribe</button>
            </div>
        </div>
    )
}