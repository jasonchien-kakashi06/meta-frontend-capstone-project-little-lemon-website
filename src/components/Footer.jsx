import "./footer.css"
import footer_logo from "../assets/footer_logo.png";

const Footer = () => {
    return (
            <footer aria-label="Footer" className="twelveColGrid">
                <img src={footer_logo} alt="Little Lemon Footer Logo" className="footerLogo" height="361" />
                
                <div className="footer-nav-content-container">
                    <div className="footer-nav-content">
                        <div aira-label="Footer Navigation">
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
                        <div aria-label="Hours & Contacts">
                            <h4>Hours & Contacts</h4>
                            { /* consider using p tag within <li></li> */ }
                            <ul>
                                <li>Tuesday - Sunday</li>
                                <li>10:30 AM - 11:00 PM</li>
                                <br />
                                <li>1500 West Taylor Street</li>
                                <li>Chicago, IL 60607</li>
                                <br />
                                <li>709-709-7709</li>
                                <br />
                                <li><a href="/#" >Email Us</a></li>
                            </ul>
                        </div>
                        <div aria-label="Social Media Links">
                            <h4>Social Links</h4>
                            <ul>
                                <li><a href="/#">Facebook</a></li>
                                <li><a href="/#">Instagram</a></li>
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