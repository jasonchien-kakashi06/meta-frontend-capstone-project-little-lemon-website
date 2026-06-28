import Button from "../button/Button";
import foods from "../../utils/mockDataFood";
import Card from "./Card";
import "./specials.css";

const Specials = () => {
    // console.log(foods);
    return (
        <>
            <span>
                <h1>Specials</h1>
            </span>
            <span>
                <Button text="Online Menu"></Button>
            </span>

            <div className="specials-card-container">
                {foods.map((food, i) => (
                    <Card key={i} 
                        title={food.title}
                        price={food.price}
                        description={food.description}
                        image={food.image} 
                    />
                ))}
            </div>
        </>
    );
}

export default Specials;