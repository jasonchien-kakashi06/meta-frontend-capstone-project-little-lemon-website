import "./App.css";

import littleLemonLogo from "./assets/header_logo.svg";
import heroSectionImage from "./assets/hero_section_image.jpg";
import greekSalad from "./assets/greek_salad.jpg";
import bruchetta from "./assets/bruchetta.jpg";
import lemonDessert from "./assets/lemon_dessert.jpg";
import profile_photo1 from "./assets/profile_photo1.png";
import profile_photo2 from "./assets/profile_photo2.png";
import profile_photo3 from "./assets/profile_photo3.png";
import profile_photo4 from "./assets/profile_photo4.png";
import about_photo1 from "./assets/about_photo1.jpg";
import about_photo2 from "./assets/about_photo2.jpg";
import footer_logo from "./assets/footer_logo.png";

function App() {
    return (
        <>
            { /* header section with nav links */}
            <header aria-label="Header">
                <nav>
                    <img src={littleLemonLogo} alt="little lemon logo" />
                    
                    <ul>
                        <li><a href="/#">Home</a></li>
                        <li><a href="/#">About</a></li>
                        <li><a href="/#">Menu</a></li>
                        <li><a href="/#">Reservation</a></li>
                        <li><a href="/#">Order Online</a></li>
                        <li><a href="/#">Login</a></li>
                    </ul>
                </nav>
            </header>
            { /* hero section */ }
            <section aria-label="Hero Section" style={{ backgroundColor:"#495E57", padding: "2rem", color:"#FFFFFF" }}>
                <div>
                    <div>
                        <h1>Little Lemon</h1>
                        <h2>Chicago</h2>
                        <p>We are family owned Mediterranean restaurant, focused on traditional recipes served with a modern twist.</p>
                        <button>Reserve a table</button>
                    </div>
                    <div className="imgContainer">
                        <img src={heroSectionImage} alt="four pieces of salmon sushi" width="349" height="365"/>
                    </div>
                </div>
            </section>

            { /* special section */ }
            <section aria-label="Special Section">
                <h1>Specials</h1>
                <button>Online Menu</button>
                <div>
                    <article aria-label="Food Card" style={{ margin: "1rem" }}>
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
                            </div>
                            <p aria-label="Food Description">This comes straight from grandma's recipe book, every last ingredient has been sourced and is as authentic as can be imagined.</p>
                            <div>
                                <a href="/#">Order a delivery &#9829;</a>
                            </div>
                        </div>
                    </article>
                </div>
            </section>



            { /* testimonials section */ }
            <section aria-label="Testimonials Section">
                <div>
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
                </div>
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

            { /* footer section */ }
            <footer aria-label="Footer">
                <img src={footer_logo} alt="Little Lemon Footer Logo" width="202" height="361" />
                <div>
                    <div>
                        <h4>Navigation</h4>
                        <ul>
                            <li><a href="/#">Home</a></li>
                            <li><a href="/#">About</a></li>
                            <li><a href="/#">Menu</a></li>
                            <li><a href="/#">Reservation</a></li>
                            <li><a href="/#">Order Online</a></li>
                            <li><a href="/#">Login</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4>Hours & Contacts</h4>
                        <ul>
                            <li>Business Hours:</li>
                            <li>Tuesday - Sunday</li>
                            <li>10:30 AM - 11:00 PM</li>
                            <li>Address:</li>
                            <li>1500 West Taylor Street</li>
                            <li>Chicago, IL 60607</li>
                            <li>Phone Number:</li>
                            <li>709-709-7709</li>
                            <li><a href="/#" >Email Us</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4>Social Media Links</h4>
                        <ul>
                            <li><a href="/#">Facebook</a></li>
                            <li><a href="/#">Instagram</a></li>
                        </ul>
                    </div>
                </div>
                <div>
                    <p>2026 © Little lemon</p>
                </div>
            </footer>
            
        </>
    );
}

export default App;
