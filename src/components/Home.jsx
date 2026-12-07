import Hero from "./sections/Hero";
import Specials from "./sections/Specials";
import Testimonials from "./sections/Testimonials";
import About from "./sections/About";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const Home = () => {
    const { hash, key, pathname } = useLocation();

    useEffect(() => {
        // edge case when the hash doesn't exist then early return
        if(!hash) return;
        document.getElementById(hash.slice(1))?.scrollIntoView({
            behaviour: "smooth",
            block: "start",
        });
    }, [hash, key, pathname]); // key changes on every navigation, so re-clicking About still scrolls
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
            <section aria-label="Testimonials Section" className="testimonials-section twelveColGrid">
                <Testimonials />
            </section>

            { /* about section */ }
            <section aria-label="About Section" className="about-section twelveColGrid" id="about-section">
                <About />
            </section>

        </>
    )
}

export default Home;