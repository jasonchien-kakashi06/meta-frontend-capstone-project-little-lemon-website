import "./bookingForm.css"
import Button from "./button/Button";

const BookingForm = () => {
    return (
      <form
        className="bookingForm"
      >
        <div>
          <div
            className="container fullNameContainer"
          >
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
            />

          </div>
        
        </div>
        <div className="container emailContainer">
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
          />

        </div>
        <div className="container dateContainer">
          <label htmlFor="date">
            Choose Reservation Date
            <span aria-label="Required" className="required">
              *
            </span>
          </label>
          <input
            name="date"
            id="date"
            type="date"
          />

        </div>

        <div className="container timeContainer">
          <label htmlFor="time">
            Choose Time
            <span aria-label="Required" className="required">
              *
            </span>
          </label>
          <select
            name="time"
            id="time"
          >

          </select>

        </div>

        <div className="container guestsContainer">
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
            min="0"
            placeholder="1"
          />

        </div>

        <div className="container seatingOptionsContainer">
          {/* <label htmlFor="seatingOptions">
            Seating Options
            <span aria-label="Required" className="required">
              *
            </span>
          </label> */}
            <fieldset>
                <label >Seating options</label>
                <div>
                    <input type="radio" id="seatingOption1" name="seatingOptions" value="indoor" />
                    <label htmlFor="seatingOption1">Indoor</label>
                    <br />
                    <input type="radio" id="seatingOption2" name="seatingOptions" value="outdoor" />
                    <label htmlFor="seatingOption2">Outdoor</label>
                </div>
            </fieldset>
        </div>

        <div
          className="container occasionContainer"
        >
          <label htmlFor="occasion">Occasion</label>
          <select            
           name="occasion"
            id="occasion"
          >
            <option selected value="none">None</option>
            <option value="birthday">Birthday</option >
            <option value="engagement">Engagement</option>
            <option value="anniversary">Anniversary</option>
          </select>
        </div>

        <div className="container commentContainer">
            <label htmlFor="comment">Your comment</label>
            <textarea id="comment" name="comment" rows="10" cols="50">

            </textarea>
        </div>

        <Button
          text="Create Reservation"
          type="submit"
        />
      </form>
    )
}

export default BookingForm;