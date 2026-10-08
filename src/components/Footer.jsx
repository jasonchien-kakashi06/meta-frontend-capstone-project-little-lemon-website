import "./footer.css"
import footer_logo from "../assets/footer_logo.png";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const Footer = () => {
    // console.log("footer component rendered");
    const navigate = useNavigate();

    useEffect(() => {
        // console.log("footer component reloaded");
    }, []);
    

    return (
            <footer aria-label="Footer" className="twelveColGrid">
                <img onClick={() => navigate("/")} src={footer_logo} alt="Little Lemon Footer Logo" className="footerLogo" />
                
                <div className="footer-nav-content-container">
                    <div className="footer-nav-content">
                        <div aira-label="Footer Navigation" className="footer-nav">
                            <h4>Navigation</h4>
                            <ul>
                                <li><Link to="/">Home</Link></li>
                                <li><Link to="/">About</Link></li>
                                <li><Link to="/">Menu</Link></li>
                                <li><Link to="/booking">Reservation</Link></li>
                                <li><Link to="/">Order Online</Link></li>
                                <li><Link to="/">Login</Link></li>
                            </ul>
                        </div>
                        <div aria-label="Hours & Contacts" className="footer-nav">
                            <h4>Hours & Contacts</h4>
                            { /* consider using p tag within <li></li> */ }
                            <ul>
                                <li>Tuesday - Sunday</li>
                                <li>10:00 AM - 11:00 PM</li>
                                <br />
                                <li>1500 West Taylor Street</li>
                                <li>Chicago, IL 60607</li>
                                <br />
                                <li>709-709-7709</li>
                                <br />
                                <li><a href="/" >Email Us</a></li>
                            </ul>
                        </div>
                        <div aria-label="Social Media Links" className="footer-nav">
                            <h4>Social Links</h4>
                            <ul>
                                <li><Link to="/">Facebook</Link></li>
                                <li><Link to="/">Instagram</Link></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div>
                    <p>2026 © Little lemon</p>
                </div>
            </footer>
    );
}

export default Footer;