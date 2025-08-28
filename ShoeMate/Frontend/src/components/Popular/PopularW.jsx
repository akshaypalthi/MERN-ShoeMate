import Data from '../../assets/PopularW/Popular.js'
import Items from '../Items/Items.jsx'
import './PopularW.css'

export default function PopularW() {
  return (
        <div className="popular-container">
            <h2>Popular Collections in Women</h2>
            <hr />
            <div className='popular-items'>
                {Data.map((item , id)=>{
                    return item.type == 'W'? <Items 
                    key={id} 
                    id={item.id}
                    Name={item.description}
                    oldPrice={item.Oldprice}
                    newPrice={item.Newprice}
                    img={item.image}
                    title={item.title}
                    /> : ''
                })}
            </div>
        </div>
    )
}