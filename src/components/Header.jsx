import "./header.css";
import littleLemonLogo from "../assets/header_logo.svg";

import Navigation from "./Navigation";

const Header = () => {
    return (
            <header aria-label="Header" className="twelveColGrid">
                <img src={littleLemonLogo} alt="Little Lemon Logo" />
                <Navigation>

                </Navigation>
            </header>
    );
}

export default Header;