import OldBookingForm from "./OldBookingForm";
import BookingForm from "./BookingForm";
import BookingHero from "./sections/BookingHero";
// import "./bookingPage.css"

const BookingPage = () => {
    return (
        <>
            <BookingHero />
            {/* <OldBookingForm /> */}
            <BookingForm />
        </>
        
    );
}

export default BookingPage;