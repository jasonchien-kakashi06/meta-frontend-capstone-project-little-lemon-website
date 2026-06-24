import './index.css';

import Header from "./components/Header";
import Sections from "./components/sections/Sections"
import Footer from "./components/Footer";
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import Booking from "./components/Booking";

function App() {

    const ShowTemplates = () => {
        return (
            <>
                <Header />
                <Outlet />
                <Footer />
            </>
        )
    };

    return (
        <>  

            <BrowserRouter>
                <Routes>
                    { /* sections */ }
                    <Route element={<ShowTemplates />}> 
                        <Route path="/" element={<Sections />} />        
                        <Route path="/booking" element={<Booking />} />
                    </Route>
                    
                </Routes>
            </BrowserRouter>


            


            

     
        </>
    );
}

export default App;
