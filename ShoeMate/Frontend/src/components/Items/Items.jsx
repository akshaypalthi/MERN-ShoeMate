import { Link } from 'react-router-dom'
import './Item.css'
export default function Items(props) {
    return (
        <div className="item">
            <Link to={`/product/${props.id}`}>
                <img onClick={window.scrollTo(0,0)} src={props.img} alt={props.title} />
            </Link>
            <p>{props.Name}</p>
            <div className="price">
                <div className="rupe">
                    <img src="/images/rupee.svg" alt="rupees" />
                    <div className="old-price">
                        {props.oldPrice}
                    </div>
                </div>
                <div className="rupe">
                    <img src="/images/rupee.svg" alt="rupee" />
                    <div className="new-price">
                        {props.newPrice}
                    </div>
                </div>
            </div>
        </div>
    )

}