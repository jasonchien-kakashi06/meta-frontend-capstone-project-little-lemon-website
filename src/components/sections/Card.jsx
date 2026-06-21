import "./Card.css"
import orderIcon from "../../assets/order_icon.png"
const Card = (props) => {
    return (
        <article className="card-container">
            <div className="card-image-container">
                <img src={props.image} alt="greek salad" width="275" height="256" /> 
            </div>
            <div className="card-content-container">
                <div>
                    <h4>{props.title}</h4> 
                    <p>${props.price}</p> 
                </div>
                
                <div>
                    <p>
                        {props.description}
                    </p>
               </div>
                <div className="card-order-container">
                    <a href="/#">Order a delivery</a>
                    <img src={orderIcon} alt="order icon" />
                </div>
            </div>
        </article>
    );

}

export default Card;