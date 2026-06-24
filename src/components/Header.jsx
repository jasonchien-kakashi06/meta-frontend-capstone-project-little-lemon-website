import "./header.css";
import littleLemonLogo from "../assets/header_logo.svg";

import Navigation from "./Navigation";
import { useNavigate } from "react-router-dom";

const Header = () => {
    console.log("header component");
    const navigate = useNavigate();
    return (
            <header aria-label="Header" className="twelveColGrid">
                <img src={littleLemonLogo} alt="Little Lemon Logo" onClick={() => navigate("/")}/>
                <Navigation />

                

                
            </header>
    );
}

export default Header;