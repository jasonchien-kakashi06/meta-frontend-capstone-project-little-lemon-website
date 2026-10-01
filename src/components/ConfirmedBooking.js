import { CheckCircleFillIcon, CalendarIcon, PeopleIcon } from '@primer/octicons-react';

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
            <section className="confirmedBookingContainer">
                <CheckCircleFillIcon size={24}/>
                <h1>Your reservation has been booked successfully</h1>
                <div>
                    {mockData.name} | <span>{mockData.email}</span>
                </div>
                <div>
                    <CalendarIcon /> {mockData.date}
                </div>
                <div>
                    <PeopleIcon /> {mockData.guests} Guests
                </div>
                <div>
                    Seating Options:{mockData.seation_options}
                </div>
                <div>
                    Occasion:{mockData.occasion}
                </div>
                <div>
                    Your comment:
                </div>
                <div>
                    {mockData.comments}
                </div>
            </section>

            
        </>
    )
}

export default ConfirmedBooking;