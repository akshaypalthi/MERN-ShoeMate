import './Newcollections.css'
export default function Newcollections(props) {
    const Men = 'https://img.lovepik.com/png/20231115/trainers-clipart-young-boy-wearing-orange-or-blue-shoes-cartoon_595567_wh860.png'
    const Women = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvNtqm38iVqj1-GuCj5nrXDR3Tm4W_vuMdQQ&s'

    return (
        <>
            <div className="Hero">
                <div className="left">
                    <div className="collection">
                        <img src="/images/New.png" alt="New Collections" />
                        <h4>Collections</h4>
                    </div>
                    <p className="description">Explore our latest shoe models!</p>
                    <button className="shop-button">Shop Now</button>
                </div>
                <div className="right">
                    <img src={props.type === 'Men' ? Men : Women} alt="Collection" />
                </div>
            </div>

        </>
    )
}