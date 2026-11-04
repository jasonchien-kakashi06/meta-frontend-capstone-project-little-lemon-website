import "./ConfirmedBooking.css";
import BookingHero from "./sections/BookingHero";
import { CheckCircleFillIcon, CalendarIcon, PeopleIcon } from '@primer/octicons-react';
import { useLocation, Navigate } from "react-router-dom";
// import { formatTime12Hour } from "../utils/formatTime";
import { RESERVATION_STORAGE_KEY } from "../utils/storageKeys";
import { formatTime12Hour } from "../utils/formatTime";

/**
 * 
 * Reuse BookingForm's grid + flexbox design
 */
const ConfirmedBooking = () => {
    const { state } = useLocation();

    // get the state object from useLocation or get the RESERVATION_STORAGE_KEY from the localStorage
    const reservationData = state ?? JSON.parse(localStorage.getItem(RESERVATION_STORAGE_KEY));

    // edge case check for empty reservationData; redirect user go booking page
    if(!reservationData) {
        return <Navigate to="/booking" replace />;
    }

    const { fullName, email, date, reservationTime, guests, seatingOption, occasion, comment } = reservationData;

    // const mockData = {
    //     fullName: "John Doe",
    //     email: "johndoe@gmail.com",
    //     date: "10-26-2026",
    //     reservationTime: "1pm",
    //     guests: "5",
    //     seatingOption: "Indoor",
    //     occasion: "None",
    //     comment:"I would like to sit near the window if possible"
    // }

    // const { fullName, email, date, reservationTime, guests, seatingOption, occasion, comment } = mockData;

    return (
        <>
            <BookingHero />
            <section className="twelveColGrid confirmed-booking-section">
                <CheckCircleFillIcon aria-hidden="true" style={{color: "#F49B33"}} id="confirm-booking-checkmark-icon" size={36} />
                <h2 id="confirmed-booking-title">Your reservation has been confirmed!</h2>
                <div className="booking-confirmation-container">
                    <div className="field-container">
                        {fullName} | <span>{email}</span>
                    </div>
                    <div className="field-container">
                        <CalendarIcon style={{ color:"#495E57" }} size={24} /> {date} |<strong>{formatTime12Hour(reservationTime)}</strong> 
                    </div>
                    <div className="field-container">
                        <PeopleIcon style={{ color:"#495E57" }} size={24} /> {guests} Guests
                    </div>
                    <div className="field-container">
                        Seating Options: <strong>{seatingOption}</strong>
                    </div>
                    <div className="field-container">
                        Occasion: <strong>{occasion}</strong>
                    </div>
                    <div className="field-container">
                        Your comments:
                    </div>
                    <div className="field-container comment-label">
                        {comment}
                    </div>
                </div>
        </section>
            
        </>
    )
}

export default ConfirmedBooking;