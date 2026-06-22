import Hero from "./Hero";
import Specials from "./Specials";
import Testimonials from "./Testimonials";
import About from "./About";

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
            <section aria-label="Testimonials Section" className="testimonials-section twelveColGrid">
                <Testimonials />
            </section>

            { /* about section */ }
            <section aria-label="About Section" className="about-section twelveColGrid">
                <About />
            </section>

        </>
    )
}

export default Sections;