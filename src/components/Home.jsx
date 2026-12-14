import Hero from "./sections/Hero";
import Specials from "./sections/Specials";
import Testimonials from "./sections/Testimonials";
import About from "./sections/About";

const Home = () => {
    return (
        <>  
            { /* hero section */ }
            <section aria-label="Hero Section" className="twelveColGrid hero-section">
                <Hero />
                { /* testing */ }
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