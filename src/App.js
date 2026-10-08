import './index.css';

import Header from "./components/Header";
import Home from "./components/Home";
import Footer from "./components/Footer";
import { BrowserRouter, Routes, Route, Outlet, useLocation } from "react-router-dom";
import BookingPage from "./components/BookingPage";
import PageNotFound from "./components/PageNotFound";
import ConfirmedBooking from './components/ConfirmedBooking';

// import Sections from "./components/sections/Sections"

function App() {
    const ShowTemplates = () => {
        // const location = useLocation();
        // console.log("location");
        // console.log(location);
        return (
            <>
                <Header />
                <main className="main">
                    <Outlet />
                </main>
                <Footer />
            </>
        )
    };
    return (
        <>  
            {/* <BrowserRouter> */}
            {/* App.js – no Router here anymore */}
                <Routes>
                    { /* sections */ }
                    <Route element={<ShowTemplates />}> 
                        <Route path="/" element={<Home />} />
                        
                        <Route path="/booking" element={<BookingPage />} />
                        { /* temporary testing url for ConfirmedBooking component */ }
                        <Route path="/booking-confirmed" element={<ConfirmedBooking />} />


                        {/* <Route path="/" element={<Sections />} />         */}
                        <Route path="/*"  element={<PageNotFound />} />
                    </Route>
                </Routes>
            {/* </BrowserRouter> */}
        </>
    );
}

export default App;
