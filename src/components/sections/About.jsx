import about_photo1 from "../../assets/about_photo1.jpg";
import about_photo2 from "../../assets/about_photo2.jpg";
import "./About.css";

const About = () => {
    return (
        <>
            <div>
                <div className="title-container">
                    <h1>Little Lemon</h1>
                    <h3 className="sub-heading">Chicago</h3>
                    <p>
                        The restaurant is run by brothers Mario and Adrian, who have always had a passion for cooking and serving delicious food. 
                        Growing up in a Mediterranean household, the brothers were exposed to traditional recipes from an early age, 
                        and they decided to bring those recipes to the masses with a modern twist. 
                    </p>
                </div>
            </div>
            <div aria-label="Image Gallery">
                <div className="image-container">
                    <img src={about_photo1} alt="a vibrant restaurant dining area" width="250" height="336" />
                </div>  
                <div className="image-container">
                    <img src={about_photo2} alt="restaurant owner Maria and Adrian" width="272" height="336" />
                </div>
            </div>
        </>
    )
}

export default About;