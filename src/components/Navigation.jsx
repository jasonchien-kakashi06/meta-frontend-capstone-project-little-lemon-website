import "./header.css";
import { Link } from "react-router-dom";
import { useState } from "react";

const Navigation = () => {
    const [dropDown, toggleDropdown] = useState(false);
    const ANIMATION_DURATION = 500;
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

            <div className="dropdown-container">
                <div className={dropDown ? "hamburgerMenu active" : "hamburgerMenu"}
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
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/">About</Link></li>
                    <li><Link to="/">Menu</Link></li>
                    <li><Link to="/booking">Reservation</Link></li>
                    <li><Link to="/">Order Online</Link></li>
                    <li><Link to="/">Login</Link></li>
                </nav>
            </div>

        </>
    );
}

export default Navigation;