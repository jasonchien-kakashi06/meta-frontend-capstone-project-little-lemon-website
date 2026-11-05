import { useState, useEffect } from "react";
import Button from "./button/Button";
import "./bookingForm.css";
import { formatTime12Hour } from "../utils/formatTime.js"
import { useNavigate } from "react-router-dom";
import { submitAPI } from "../utils/metaAPI.js";
import { RESERVATION_STORAGE_KEY } from "../utils/storageKeys";


const isNotEmpty = (input) => {
  // required field accepts whitespaces "   " so trim() fill in the gap and ensure we receive an empty string
  // trim() will trim out the the whitespaces from both end of the input (beginning and ending whitespace, but not whitespace in between)
  return input.trim() !== "";
}

const isValidEmail = (input) => {
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input);
  // if(!validEmail) {
  //   alert("the email format is invalid");
  // }
  return validEmail;
}

const isValidGuests = (input) => {
  const n = Number(input);
  return Number.isInteger && n >= 1 && n <= 10; // mirrors the HTML attributes min="1" and max="10"
}



const BookingForm = ({ availableTimes, dispatch }) => {
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [date, setDate] = useState("");
    // reservationTime state may be removed down the road due to the `availableTimeReducer in the `BookingPage` 
    const [reservationTime, setReservationTime] = useState("");
    const [guests, setGuests] = useState("1");
    const [seatingOption, setSeatingOption] = useState("");
    const [occasion, setOccasion] = useState("None");
    const [comment, setComment] = useState("");

    const navigate = useNavigate();

    const isFormValid = 
      isNotEmpty(fullName) &&
      isValidEmail(email) &&
      isNotEmpty(reservationTime) && 
      isValidGuests(guests) &&
      isNotEmpty(seatingOption);

    const handleSubmit = (e) => {
      // if the form is invalid then return immediately
      // this is an additional guard
      if(!isFormValid) {
        return;
      }
      e.preventDefault();

      // console.log("form submitted!");
      
      const reservationData = {
        fullName,
        email,
        date,
        reservationTime,
        guests,
        seatingOption,
        occasion,
        comment
      };

      const isSuccess = submitAPI(reservationData);

      if(isSuccess) {
        // store the reservationData to the localStorage with the related key
        localStorage.setItem(RESERVATION_STORAGE_KEY, JSON.stringify(reservationData));
        // `replace: true` avoids adding a stale "confirmed" entry the user
        // could land back on via Back/Forward without fresh state
        navigate("/booking-confirmed", { state: reservationData, replace: true} );
       }
       // else: stay on the form – we can stay an erro state here later
    }

    const handleFullName = (e) => {
      setFullName(e.target.value);
    }
    const handleEmail = (e) => {
      setEmail(e.target.value);
    }
    const handleDate = (e) => {
      // pass the selectedDate to updateTimes() (callback function from the parent)
      setDate(e.target.value);
      dispatch({ type: "UPDATE_TIMES", payload: e.target.value }); // date included
    }

    const handleReservationTime = (e) => {
      setReservationTime(e.target.value);
    }

    // const handleSetAvailableTimes = (e) => {
    //   // call the updateTimes function
    //   // which is a callback function passed down by the parent component BookingPage 
    //   console.log("handleSetAvailableTimes() is called");
    //   updateTimes(e.target.value);
    // }

    const handleGuests = (e) => {
      setGuests(e.target.value);
    }
    const handleSeatingOptions = (e) => {
      setSeatingOption(e.target.value);
    }
    const handleOccasion = (e) => {
      setOccasion(e.target.value);
    }
    const handleComment = (e) => {
      setComment(e.target.value);
    }

    useEffect(() => {
      // console.log("useEffect hook BookingForm.jsx");
      // console.log("availableTimes: ", availableTimes);
    }, [])


    
    return (
      <section className="twelveColGrid bookingReservationSection">

        <h2 id="bookingFormTitle">Book Your Reservation</h2>
        <form className="bookingFormGrid" onSubmit={handleSubmit}>  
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
              value={fullName}
              onChange={handleFullName}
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
              value={email}
              onChange = {handleEmail}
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
              value= {date}
              // onChange = {updateTimes}
              onChange = {handleDate}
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
              value={reservationTime}
              // value={availableTimes}
              onChange={handleReservationTime}
              // onChange={updateTimes}

              // the `options` parameter is not supported in HTML5 
              // has to use other approach such as `FormikSelect`
              // options={availableTimes}
            >
              <option value="" disabled>Please choose a time</option>

              {/* <option value="10am">10:00 am</option>
              <option value="11am">11:00 am</option>
              <option value="12pm">12:00 pm</option>
              <option value="1pm">1:00 pm</option>
              <option value="2pm">2:00 pm</option>
              <option value="3pm">3:00 pm</option>
              <option value="4pm">4:00 pm</option>
              <option value="5pm">5:00 pm</option>
              <option value="6pm">6:00 pm</option>
              <option value="7pm">7:00 pm</option>
              <option value="8pm">8:00 pm</option>
              <option value="9pm">9:00 pm</option>
              <option value="10pm">10:00 pm</option> */}
              {
                // need an algorithm for converting time into 1pm, 2pm ... 10pm format
                // convert into friendly readable message
                availableTimes.map((time, index) => {
                  // let divisor = 12;
                  // let dividend = Number(time.slice(0, 2));
                  // let convertedTime12HourFormat = 0;
                  // let timePeriod = "";
                  // if(dividend !== 12) {
                  //    convertedTime12HourFormat = dividend % divisor;
                  //    if(dividend < 12) {
                  //       timePeriod = convertedTime12HourFormat + "am";
                  //    } 
                  //    if (dividend >= 12) {
                  //     timePeriod = convertedTime12HourFormat + "pm";
                  //    }
                  // } else { // divident === 12
                  //   convertedTime12HourFormat = 12;
                  //   timePeriod = convertedTime12HourFormat + "pm";
                  // }

                  let formattedTime = formatTime12Hour(time);
                  return <option key={time} value={time}>{formattedTime}</option>
                })
              }
              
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
              value={guests}
              onChange={handleGuests}
            />

          </div>

          { /* incremental design approach */ } 
          <fieldset className="formFieldContainer seatingOptionsContainer">            
              <legend>Seating options<span aria-label="Required" className="required">*</span></legend>
              <div className="seatingOptionsContainerRadioButtons">
                  <input 
                    type="radio" 
                    id="seatingOption1" 
                    name="seatingOptions" 
                    value="Indoor" 
                    checked={seatingOption === "Indoor"}
                    onChange={handleSeatingOptions}
                    required
                  />
                  <label htmlFor="seatingOption1">Indoor</label>
              </div>
              <div className="seatingOptionsContainerRadioButtons">
                  <input 
                    type="radio" 
                    id="seatingOption2" 
                    name="seatingOptions" 
                    value="Outdoor" 
                    checked={seatingOption === "Outdoor"}
                    onChange={handleSeatingOptions}
                    required
                  />
                  <label htmlFor="seatingOption2">Outdoor</label>
              </div>
          </fieldset>

          <div className="formFieldContainer occasionContainer">
            <label htmlFor="occasion">Occasion</label>
            <select            
              name="occasion"
              id="occasion"
              value={occasion}
              onChange={handleOccasion}
            >
              <option value="None">None</option>
              <option value="Birthday">Birthday</option >
              <option value="Engagement">Engagement</option>
              <option value="Anniversary">Anniversary</option>
            </select>
          </div>

          <div className="formFieldContainer commentContainer">
              <label htmlFor="comment">Your comment</label>
              <textarea 
                id="comment" 
                name="comment" 
                rows="10" 
                cols="50" 
                value={comment} 
                onChange={handleComment}
              >

              </textarea>
          </div>

          <Button
            text="Reserve Now"
            type="submit"
            id="reserve_button"
            disabled={!isFormValid}
          />
        </form>
      </section>
    )
}

export default BookingForm;