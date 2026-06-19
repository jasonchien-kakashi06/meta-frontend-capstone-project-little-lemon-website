import heroSectionImage from "../../assets/hero_section_image.jpg";
import "./hero.css"


const Hero = () => {
    return (
        <>
            <div>
                <div className="hero-content">
                    <div className="title-container">
                        <h1>Little Lemon</h1>
                        <h2 className="sub-heading">Chicago</h2>
                    </div>
                    <p>
                        We are family owned Mediterranean restaurant, focused on traditional recipes served with a modern twist.
                    </p>
                    <button>Reserve a table</button>
                </div>
            </div>
            <div className="img-container">
                <img src={heroSectionImage} alt="four pieces of salmon sushi" width="349" height="365"/>
            </div>
        </>
    )
}

export default Hero;