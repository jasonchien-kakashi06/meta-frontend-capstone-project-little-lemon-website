import './index.css';

import Header from "./components/Header";
import Sections from "./components/sections/Sections"
import Footer from "./components/Footer";

function App() {
    return (
        <>
            <Header />
            { /* sections */ }           
            <Sections />

            { /* footer section */ }
            <Footer />            
        </>
    );
}

export default App;
