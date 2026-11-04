import "./header.css";
import { Link } from "react-router-dom";
import { useState } from "react";

const Navigation = () => {
    // state for enabling the display of hamburger dropdown for mobile navigation 
    const [dropDown, toggleDropdown] = useState(false);
    const ANIMATION_DURATION = 200;
    // const ANIMATION_DURATION = 2000;
    return (
        <>
            <nav>
                <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/">About</Link></li>
                    <li><Link to="/">Menu</Link></li>
                    <li><Link to="/booking">Reservation</Link></li>
                    <li><Link to="/">Order Online</Link></li>
                    <li><Link to="/">Login</Link></li>
                </ul>
            </nav>

            <div className="mobileDropdownContainer">
                { /* Stage 3 setup click toggles state -> bars animate to "X" + dropdown fades animation */ }
                <div className={dropDown ? "mobileHamburgerMenu active" : "mobileHamburgerMenu"}
                    onClick={() => dropDown 
                                    ? setTimeout(() => toggleDropdown(!dropDown), ANIMATION_DURATION)
                                    : toggleDropdown(!dropDown)
                            }
                >   
                    <div></div>
                    <div></div>
                    <div></div>
                </div>
                <nav className="dropdown">
                    <Link to="/">Home</Link>
                    <Link to="/">About</Link>
                    <Link to="/">Menu</Link>
                    <Link to="/booking">Reservation</Link>
                    { /* temporary added for testing purpose */ }
                    {/* <Link to="/booking-confirmed">Confirmed Booking</Link> */}
                    <Link to="/">Order Online</Link>
                    { /* commented out for testing purpose }
                    {/* <Link to="/">Login</Link> */}

                </nav>
            </div>

        </>
    );
}

export default Navigation;