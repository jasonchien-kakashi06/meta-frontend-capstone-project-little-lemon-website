import Button from "./button/Button";
import "./bookingForm.css";

const BookingForm = () => {
    return (
      <section className="twelveColGrid bookingReservationSection">

        <h2 id="bookingFormTitle">Book Your Reservation</h2>
        <form className="bookingFormGrid">  
          <div className="formFieldContainer fullNameContainer">
            <label htmlFor="fullName">
              Full Name
              <span aria-label="Required" className="required">
                *
              </span>
            </label>
            <input
              type="text"
              name="fullName"
              id="fullName"
              required
            />

          </div>
          
          <div className="formFieldContainer emailContainer">
            <label htmlFor="email">
              Email
              <span aria-label="Required" className="required">
                *
              </span>
            </label>
            <input
              name="email"
              id="email"
              type="email"
              required
            />

          </div>
          <div className="formFieldContainer dateContainer">
            <label htmlFor="date">
              Choose reservation date
              <span aria-label="Required" className="required">
                *
              </span>
            </label>
            <input
              name="date"
              id="date"
              type="date"
              required
            />

          </div>

          <div className="formFieldContainer timeContainer">
            <label htmlFor="time">
              Choose reservation time
              <span aria-label="Required" className="required">
                *
              </span>
            </label>
            <select
              name="time"
              id="time"
              required
            >
              <option value="12PM">12:00 PM</option>
              <option value="1PM">1:00 PM</option >
            </select>

          </div>

          <div className="formFieldContainer guestsContainer">
            <label htmlFor="guests">
              Number of People
              <span aria-label="Required" className="required">
                *
              </span>
            </label>
            <input
              name="guests"
              id="guests"
              type="number"
              min="1"
              max="10"
              required
            />

          </div>

          { /* incremental design approach */ } 
          <fieldset className="formFieldContainer seatingOptionsContainer">            
              <legend htmlFor="seatingOptions">Seating options<span aria-label="Required" className="required">*</span></legend>
              <div className="seatingOptionsContainerRadioButtons">
                  <input type="radio" id="seatingOption1" name="seatingOptions" value="indoor" />
                  <label htmlFor="seatingOption1">Indoor</label>
              </div>
              <div className="seatingOptionsContainerRadioButtons">
                  <input type="radio" id="seatingOption2" name="seatingOptions" value="outdoor" />
                  <label htmlFor="seatingOption2">Outdoor</label>
              </div>
          </fieldset>

          <div className="formFieldContainer occasionContainer">
            <label htmlFor="occasion">Occasion</label>
            <select            
              name="occasion"
              id="occasion"
            >
              <option value="none">None</option>
              <option value="birthday">Birthday</option >
              <option value="engagement">Engagement</option>
              <option value="anniversary">Anniversary</option>
            </select>
          </div>

          <div className="formFieldContainer commentContainer">
              <label htmlFor="comment">Your comment</label>
              <textarea id="comment" name="comment" rows="10" cols="50">

              </textarea>
          </div>

          <Button
            text="Reserve Now"
            type="submit"
            id="reserve_button"
          />
        </form>
      </section>
    )
}

export default BookingForm;