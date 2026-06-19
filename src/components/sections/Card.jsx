const Card = (props) => {
    return (
        <article aria-label="Food Card" style={{ margin: "1rem" }}>
            <div>
                <img src={props.image} alt="greek salad" width="275" height="256" /> { /* food.image */ }
            </div>
            <div aria-label="Card Content">
                <div aria-label="Title and Price">
                    <h4>{props.title}</h4> { /* food.title */}
                    <p>${props.price}</p> { /* food.price */}
                </div>
                { /* food.description */ }
                <p aria-label="Food Description">
                    {props.description}
                </p>
                <div>
                    <a href="/#">Order a delivery &#9829;</a>
                </div>
            </div>
        </article>
    );

}

export default Card;