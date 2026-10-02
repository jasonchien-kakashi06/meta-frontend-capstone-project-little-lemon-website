import "./OldConfirmedBooking.css";
import BookingHero from "./sections/BookingHero";
import { CheckCircleFillIcon, CalendarIcon, PeopleIcon } from '@primer/octicons-react';


/**
 * 
 * Reuse BookingForm's grid + flexbox design
 */
const OldConfirmedBooking = () => {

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
            <section className="twelveColGrid confirmedBookingContainer">
                <CheckCircleFillIcon id="confirmBookingCheckmarkIcon" size={24}/>
                <h2 id="confirmedBookingTitle">Your reservation has been booked successfully</h2>

                <div className="confirmedBookingGrid">
                    <div className="fieldContainer confirmedBookingUserInfo">
                        {mockData.name} | <span>{mockData.email}</span>
                    </div>
                    <div className="fieldContainer">
                        <CalendarIcon /> {mockData.date}
                    </div>
                    {/* <div className="fieldContainer">
                        <PeopleIcon /> {mockData.guests} Guests
                    </div>
                    <div className="fieldContainer">
                        Seating Options:{mockData.seation_options}
                    </div>
                    <div className="fieldContainer">
                        Occasion:{mockData.occasion}
                    </div>
                    <div className="fieldContainer">
                        Your comment:
                    </div>
                    <div className="fieldContainer">
                        {mockData.comments}
                    </div> */}
                </div>
            </section>

            
        </>
    )
}

export default OldConfirmedBooking;