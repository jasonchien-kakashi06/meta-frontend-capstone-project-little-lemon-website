import "./ConfirmedBooking.css";
import BookingHero from "./sections/BookingHero";
import { CheckCircleFillIcon, CalendarIcon, PeopleIcon } from '@primer/octicons-react';


/**
 * 
 * Reuse BookingForm's grid + flexbox design
 */
const ConfirmedBooking = () => {

    const mockData = {
        name: "John Doe",
        email: "johndoe@gmail.com",
        date: "10-26-2026",
        reservation_time: "1pm",
        guests: "5",
        seating_options: "Indoor",
        occasion: "None",
        comments:"I would like to sit near the window if possible"
    }

    const { name, email, date, reservation_time, guests, seating_options, occasion, comments } = mockData;

    return (
        <>
            <BookingHero />
            <section className="twelveColGrid confirmed-booking-section">
                <CheckCircleFillIcon aria-hidden="true" style={{color: "#F49B33"}} id="confirmbooking-checkmarkicon" size={36} />
                <h2 id="confirmed-booking-title">Your reservation has been confirmed!</h2>
                <div className="booking-confirmation-container">
                    <div className="field-container">
                        {name} | <span>{email}</span>
                    </div>
                    <div className="field-container">
                        <CalendarIcon style={{ color:"#495E57" }} size={24} /> {date} |<strong>{reservation_time}</strong> 
                    </div>
                    <div className="field-container">
                        <PeopleIcon style={{ color:"#495E57" }} size={24} /> {guests} Guests
                    </div>
                    <div className="field-container">
                        Seating Options: <strong>{seating_options}</strong>
                    </div>
                    <div className="field-container">
                        Occasion: <strong>{occasion}</strong>
                    </div>
                    <div className="field-container">
                        Your comments:
                    </div>
                    <div className="field-container comment-label">
                        {comments}
                    </div>
                </div>
        </section>
            
        </>
    )
}

export default ConfirmedBooking;