import bookingHeroImage from "../../assets/about_photo1.jpg";
import { ClockIcon, LocationIcon, ArrowRightIcon } from "@primer/octicons-react";
import "./bookingHero.css";

const BookingHero = () => {
    return (
        <>
            <section className="twelveColGrid bookingHeroSection">
                <div className="imageContainer">
                    <img src={bookingHeroImage} alt="Booking Hero" />
                </div>

                { /* new flexbox setup */ }
                <div className="bookingHeroContentContainer">  
                    <div className="infoRow">
                        <div className="addressContainer">
                            <LocationIcon />1500 West Taylor Street, Chicago, Illinois 60607
                        </div>
                        <a className="directionsContainer" href="https://maps.google.com/?q=1500+West+Taylor+Street+Chicago+IL+60607" target="_blank" rel="noopener noreferrer"> 
                            <ArrowRightIcon />Get Directions
                        </a>
                    </div>
                    <div className="businessHoursContainer">
                        <ClockIcon/>Tuesday - Sunday 10:30 AM - 11:00 PM
                    </div>
                </div>

                { /* old grid layout setup */ }
                {/* <div className="bookingHeroContentContainer">
                        <div className="addressContainer">
                            <LocationIcon />1500 West Taylor Street, Chicago, Illinois 60607
                        </div>
                        <a className="directionsContainer" href="https://maps.google.com/?q=1500+West+Taylor+Street+Chicago+IL+60607" target="_blank" rel="noopener noreferrer"> 
                            <ArrowRightIcon />Get Directions
                        </a>
                    <div className="businessHoursContainer">
                        <ClockIcon/>Tuesday - Sunday 10:30 AM - 11:00 PM
                    </div>
                </div> */}
            </section>
        </>
    )
}

export default BookingHero;