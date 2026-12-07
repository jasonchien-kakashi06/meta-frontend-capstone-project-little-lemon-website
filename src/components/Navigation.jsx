import "./header.css";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

const Navigation = () => {
    // state for enabling the display of hamburger dropdown for mobile navigation 
    const [dropDown, toggleDropdown] = useState(false);
    const ANIMATION_DURATION = 200;
    // const ANIMATION_DURATION = 2000;

    // const homePageHandleClick = (anchor) => () => {
    //     const currentPath = window.location.pathname;
    //     if(currentPath !== "/") {
    //         navigate("/");
    //     }
    //     const id = `${anchor}-section`;
    //     const element = document.getElementById(id);
    //     if (element) {
    //         element.scrollIntoView({
    //             behavior: "smooth",
    //             block: "start",
    //         })
    //     }
    // }

    useEffect(() => {
        console.log("Navigation");
        const currentUrl = window.location.href;
        console.log(`currentUrl: ${currentUrl}`);
        const currentPath = window.location.pathname;
        console.log(`currentPath: ${currentPath}`)
    }, [])
    return (
        <>
            <nav>
                <ul>
                    <li><Link to="/">Home</Link></li>
                    {/* <li><Link to="/" onClick={homePageHandleClick("about")}>About</Link></li> */}
                    <li><Link to="/#about-section">About</Link></li>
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
                    {/* <Link onClick={homePageHandleClick("about")}>About</Link> */}
                    <li><Link to="/#about-section">About</Link></li>
                    <Link to="/">Menu</Link>
                    <Link to="/booking">Reservation</Link>
                    <Link to="/">Order Online</Link>
                    <Link to="/">Login</Link>

                </nav>
            </div>

        </>
    );
}

export default Navigation;