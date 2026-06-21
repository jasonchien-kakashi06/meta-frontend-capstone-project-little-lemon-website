import Button from "../button/Button";
import foods from "../../utils/mockDataFood";
import Card from "./Card";
import "./Specials.css";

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

            <div>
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