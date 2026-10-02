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
        guests: "5",
        seation_options: "indoor",
        occasion: "none",
        comments:"I would like to sit near the window if possible"
    }
    return (
        <>
            <BookingHero />
            <div className="booking-confirmation-container">
                <div className="confirmation-box">
                    <CheckCircleFillIcon id="confirmbooking-checkmarkicon" size={24}/>
                    <h2 id="confirmedBookingTitle">Your reservation has been booked successfully</h2>

                    <div className="field-container" id="confirmed-booking-userinfo">
                        {mockData.name} | <span>{mockData.email}</span>
                    </div>
                    <div className="field-container">
                        <CalendarIcon /> {mockData.date} | {mockData.reservation_time} 
                    </div>
                    <div className="field-container">
                        <PeopleIcon /> {mockData.guests} Guests
                    </div>
                    <div className="field-container">
                        Seating Options:{mockData.seation_options}
                    </div>
                    <div className="field-container">
                        Occasion:{mockData.occasion}
                    </div>
                    <div className="field-container">
                        Your comment:
                    </div>
                    <div className="field-container">
                        {mockData.comments}
                    </div>
                </div>
            </div>

            
        </>
    )
}

export default ConfirmedBooking;