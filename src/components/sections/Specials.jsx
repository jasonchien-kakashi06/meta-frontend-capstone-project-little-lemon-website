import greekSalad from "../../assets/greek_salad.jpg";
import bruchetta from "../../assets/bruchetta.jpg";
import lemonDessert from "../../assets/lemon_dessert.jpg";
import Button from "../button/Button";
import foods from "../../utils/mockDataFood";
import Card from "./Card";

const Specials = () => {
    console.log(foods);
    return (
        <>
            <span>
                <h1>Specials</h1>
            </span>
            <span>
                <Button text="Online Menu"></Button>
            </span>

            <div>
                {foods.map((food, i) => (
                    <Card key={i} 
                        title={food.title}
                        price={food.price}
                        description={food.description}
                        image={food.image} 
                    />
                ))}
                {/* <article aria-label="Food Card" style={{ margin: "1rem" }}>
                    <div>
                        <img src={greekSalad} alt="greek salad" width="275" height="256" /> 
                    </div>
                    <div aria-label="Card Content">
                        <div aria-label="Title and Price">
                            <h4>Greek Salad</h4>
                            <p>$12.99</p> 
                        </div>
                        <p aria-label="Food Description">The famous greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons.</p>
                        <div>
                            <a href="/#">Order a delivery &#9829;</a>
                        </div>
                    </div>
                </article>

                <article aria-label="Food Card" style={{margin: "1rem"}} >
                    <div>
                        <img src={bruchetta} alt="bruchetta" width="275" height="256" /> 
                    </div>
                    <div aria-label="Card Content">
                        <div aria-label="Title and Price">
                            <h4>Bruschetta</h4> 
                            <p>$5.99</p> 
                        </div>
                        
                        <p aria-label="Food Description">Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil.</p>
                        <div>
                            <a href="/#">Order a delivery &#9829;</a>
                        </div>
                    </div>
                </article>

                <article aria-label="Food Card" style={{margin: "1rem"}} >
                    <div>
                        <img src={lemonDessert} alt="lemon dessert" width="275" height="256" /> 
                    </div>
                    <div aria-label="Card Content">
                        <div aria-label="Title and Price">
                            <h4>Lemon Dessert</h4> 
                            <p>$4.99</p> 
                        </div>
                        
                        <p aria-label="Food Description">This comes straight from grandma's recipe book, every last ingredient has been sourced and is as authentic as can be imagined.</p>
                        <div>
                            <a href="/#">Order a delivery &#9829;</a>
                        </div>
                    </div>
                </article> */}
            </div>
        </>
    );
}

export default Specials;