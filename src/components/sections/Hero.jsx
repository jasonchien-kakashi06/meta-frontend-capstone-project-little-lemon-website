import "./hero.css"
import heroSectionImage from "../../assets/hero_section_image.jpg";
import Button from "../button/Button.jsx";


const Hero = () => {
    return (
        <>
            <div className="hero-content-container">
                <div className="hero-content">
                    <div className="title-container">
                        <h1>Little Lemon</h1>
                        <h2 className="sub-heading">Chicago</h2>
                    </div>
                    <p>
                        We are family owned Mediterranean restaurant, focused on traditional recipes served with a modern twist.
                    </p>
                    <Button text="Reserve a Table"></Button>
                </div>
            </div>
            <div className="img-container">
                <img src={heroSectionImage} alt="four pieces of salmon sushi" width="349" height="365"/>
            </div>
        </>
    )
}

export default Hero;