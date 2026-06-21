import Hero from "./Hero";
// import profile_photo1 from "../../assets/profile_photo1.png";
// import profile_photo2 from "../../assets/profile_photo2.png";
// import profile_photo3 from "../../assets/profile_photo3.png";
// import profile_photo4 from "../../assets/profile_photo4.png";
import about_photo1 from "../../assets/about_photo1.jpg";
import about_photo2 from "../../assets/about_photo2.jpg";

import Specials from "./Specials";
import Testimonials from "./Testimonials";

const Sections = () => {
    return (
        <>  
            { /* hero section */ }
            <section aria-label="Hero Section" className="twelveColGrid hero-section">
                <Hero />
            </section>
            

            { /* special section */ }
            <section aria-label="Specials Section" className="specials-section twelveColGrid">
                <Specials />
            </section>



            { /* testimonials section */ }
            <section aria-label="Testimonials Section">
                <Testimonials />

                {/* <div>
                    <h1>Testimonials</h1>
                    <div className="reviewsContainer">
                        <article>
                            <div className="imgContainer">
                                <img src={profile_photo1} alt="profile of a user"/>
                            </div>
                            <div aria-label="Name and Username">
                                <p>Sara Lopez</p>
                                <small>Username: Sara72</small>
                            </div>
                            <span>Star Rating: start star start star star</span>
                            <p aria-label="Review Description">"Seriously cannot stop thinking about the Turkish Mac n' Cheese!!"</p>
                        </article>
                        <article>
                            <div className="imgContainer">
                                <img src={profile_photo2} alt="profile of a user" />
                            </div>
                            <div aria-label="Name and Username">
                                <p>Jon Do</p>
                                <small>Johnny_Utah</small>
                            </div>
                            <span>Star Rating: start star start star star</span>
                            <p aria-label="Review Description">"We had such a great time celebrating my grandmothers birthday!"</p>
                        </article>
                        <article>
                            <div className="imgConrtainer">
                                <img src={profile_photo3} alt="profile of a user" />
                            </div>
                            <div aria-label="Name and Username">
                                <p>Jenny Sun</p>
                                <small>JennyS</small>
                            </div>
                            <span>Star Rating: star star star star star</span>
                            <p aria-label="Review Description">"Best Feta Salad in town. Flawless everytime!"</p>
                        </article>
                        <article>
                            <div className="imgContainer">
                                <img src={profile_photo4} alt="profile of a user" />
                            </div>
                            <div aria-label="Name and Username">
                                <p>Chris Kim</p>
                                <small>CK72</small>
                            </div>
                            <span>Star Rating: star star star star star</span>
                            <p aria-label="Review Description">"Such a chilled out atmosphere - love it!"</p>
                        </article>
                    </div>
                </div> */}
            </section>

            { /* about section */ }
            <section aria-label="About Section">
                <div>
                    <div className="titleContainer">
                        <h1>Little Lemon</h1>
                        <h3>Chicago</h3>
                        <p>
                           The restaurant is run by brothers Mario and Adrian, who have always had a passion for cooking and serving delicious food. 
                           Growing up in a Mediterranean household, the brothers were exposed to traditional recipes from an early age, 
                           and they decided to bring those recipes to the masses with a modern twist. 
                        </p>
                    </div>
                    <div aria-label="Image Gallery">
                        <div className="imgContainer">
                            <img style={{ margin: "2rem" }} src={about_photo1} alt="a vibrant restaurant dining area" width="250" height="336" />
                        </div>  
                        <div className="imgContainer">
                            <img style={{ margin: "2rem" }} src={about_photo2} alt="restaurant owner Maria and Adrian" width="272" height="336" />
                        </div>
                    </div>
                </div>
              
            </section>

        </>
    )
}

export default Sections;