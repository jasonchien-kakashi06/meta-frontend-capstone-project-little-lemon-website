import BookingForm from "./BookingForm";
import "./bookingPage.css"

const BookingPage = () => {
    return (
        <section className="booking-section">
            <h2>Book Your Reservation</h2>
            <BookingForm />
        </section>
    );
}

export default BookingPage;