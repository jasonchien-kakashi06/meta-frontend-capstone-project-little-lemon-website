import bookingHeroImage from "../../assets/about_photo1.jpg";
import { ClockIcon, LocationIcon, ArrowRightIcon } from "@primer/octicons-react";
import "./bookingHero.css";

const BookingHero = () => {
    return (
        <>
            <section className="bookingHeroSection">
                <div className="imageContainer">
                    <img src={bookingHeroImage} alt="Booking Hero" width="350px" height="250px"/>
                </div>
                <div className="bookingHeroContainer">
                    <div className="addressContainer">
                        <LocationIcon />1500 West Taylor Street, Chicago, Illinois 60607
                    </div>
                    <div className="directionsContainer">
                        <ArrowRightIcon />Get Directions
                    </div>
                    <div className="businessHoursContainer">
                        <ClockIcon/>Tuesday - Sunday 10:30 AM - 11:00 PM
                    </div>
                </div>
            </section>
        </>
    )
}

export default BookingHero;