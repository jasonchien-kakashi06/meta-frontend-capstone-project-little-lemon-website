import "./header.css";
import littleLemonLogo from "../assets/header_logo.svg";

import Navigation from "./Navigation";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const Header = () => {
    // console.log("header component rendered");
    const navigate = useNavigate();

    useEffect(() => {
        // console.log("header component reloaded");
    }, []);

    return (
            <header aria-label="Header" className="twelveColGrid">
                <img src={littleLemonLogo} alt="Little Lemon Logo" onClick={() => navigate("/")}/>
                <Navigation />
            </header>
    );
}
export default Header;

