import { useEffect } from "react";
import Button from "./button/Button";
import "./bookingForm.css";
import { formatTime12Hour } from "../utils/formatTime.js"
import { useNavigate } from "react-router-dom";
import { submitAPI } from "../utils/metaAPI.js";
import { RESERVATION_STORAGE_KEY } from "../utils/storageKeys";
import { useFormik } from 'formik';
import { UPDATE_RESERVATION_TIMES } from "../utils/reservationActions.js";


const isNotEmpty = (input) => {
  // required field accepts whitespaces "   " so trim() fill in the gap and ensure we receive an empty string
  // trim() will trim out the the whitespaces from both end of the input (beginning and ending whitespace, but not whitespace in between)
  return input.trim() !== "";
}

/**
 * 
 * @param {String} input 
 * @returns boolean
 * returns true if the email is valid
 * otherwise returns false
 * valid email format name@emai..com
 */
const isValidEmail = (input) => {
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input);
  // if(!validEmail) {
  //   alert("the email format is invalid");
  // }
  return validEmail;
}

const isValidGuests = (input) => {
  const n = Number(input); // converting the string input into number
  return Number.isInteger(n) && n >= 1 && n <= 10; // mirrors the HTML attributes min="1" and max="10"
}

// a custom validation function for formik
const validate = values => {
  const errors = { };
  if(!isNotEmpty(values.fullName)) {
    errors.fullName = "Required";
  }

  if(!values.email) {
    errors.email = "Required";
  } else if (!isValidEmail(values.email)) {
    errors.email = "Invalid email address, valid email format: john@example.com"
  }
  if(!values.date) {
    errors.date = "Required";
  }
  if(!values.reservationTime) {
    errors.reservationTime = "Please choose a reservation time";
  }
  if (!isValidGuests(values.guests)) {
    errors.guests = "Invalid guest number, please enter a value between 1 to 10";
  }

  if(!values.seatingOption) {
    errors.seatingOption = "Pleaese choose a seating option";
  }

  return errors;
}

const BookingForm = ({ state, dispatch }) => {
    const formik = useFormik({
      initialValues: {
        fullName: "",
        email: "",
        date: "",
        reservationTime: "",  // new step 1
        guests: "1",
        seatingOption: "",    // new step 1
        occasion: "None",     // new step 1
        comment: "",
        
        
      }, 
      validate,
      validateOnMount: true, // new step 3: 
      onSubmit: values => {
        alert(JSON.stringify(values, null, 4));  // a placeholder for onSubmit function
      }
    })

    const handleDateChange = (e) => {
      formik.handleChange(e);                                               // 1 call the formik handle change to udpate the date field's value
      const selectedDate = e.target.value; 
      dispatch({type: UPDATE_RESERVATION_TIMES, payload: selectedDate });   // 2 dispatch the new selected date and the action.type to the updateTimes reducer
      formik.setFieldValue("reservationTime", "");                          // 3 reset the reservationTime filed as an empty string in case of containing invalid time from the previous date
      formik.setFieldTouched("reservationTime", false, false);              // 4 set the field untocuehd and set shouldValid to false
    }
    const navigate = useNavigate();


    useEffect(() => {
      console.log("useEffect hook BookingForm.jsx");
      // console.log(formik.values);
      console.log("state: ", state);

    }, [])


    
    return (
      <section className="twelveColGrid bookingReservationSection">

        <h2 id="bookingFormTitle">Book Your Reservation</h2>
        <form className="bookingFormGrid" onSubmit={formik.handleSubmit} noValidate>  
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
              // formik integration
              value={formik.values.fullName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              aria-invalid={formik.touched.fullName && formik.errors.fullName ? "true": "false" }
              aria-describedby={formik.touched.fullName && formik.errors.fullName ? "fullName-error" : undefined}
            />
            {formik.touched.fullName && formik.errors.fullName ? <div  id="fullName-error" className="error">{formik.errors.fullName}</div>: null}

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
              // formik integration
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              aria-invalid={formik.touched.email && formik.errors.email ? "true" : "false"}
              aria-describedby={formik.touched.email && formik.errors.email ? "email-error" : undefined }
            />
           {formik.touched.email && formik.errors.email ? <div id="email-error" className="error">{formik.errors.email}</div>: null}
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
              // formik integration
              value={formik.values.date}
              // onChange={formik.handleChange}
              onChange={handleDateChange}
              onBlur={formik.handleBlur}
              aria-invalid={formik.touched.date && formik.errors.date ? "true" : "false"}
              aria-describedby={formik.touched.date && formik.errors.date ? "date-error": undefined}
            />
            {formik.touched.date && formik.errors.date ? <div id="date-error" className="error">{formik.errors.date}</div>: null}
          </div>

          <div className="formFieldContainer timeContainer">
            <label htmlFor="reservationTime">
              Choose reservation time
              <span aria-label="Required" className="required">
                *
              </span>
            </label>
            <select
              name="reservationTime"
              id="reservationTime"
              value={formik.values.reservationTime}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              disabled={!formik.values.date}
              aria-invalid={formik.touched.reservationTime && formik.errors.reservationTime ? "true" : "false"}
              aria-describedby={formik.touched.reservationTime && formik.errors.reservationTime ? "reservationTime-error": undefined}
            >
              <option value="" disabled>Please choose a time</option>
              {
                // need an algorithm for converting time into 1pm, 2pm ... 10pm format
                // convert into friendly readable message
                state.reservationList.map((reservation, index) => {
                  let formattedTime = formatTime12Hour(reservation);
                  return <option key={reservation} value={reservation}>{formattedTime}</option>
                })
              }
            </select>
            {formik.touched.reservationTime && formik.errors.reservationTime ? <div id="reservationTime-error" className="error">{formik.errors.reservationTime}</div> : null}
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
              // formik integration
              value={formik.values.guests}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              aria-invalid={formik.touched.guests && formik.errors.guests ? "true" : "false"}
              aria-describedby={formik.touched.guests && formik.errors.guests ? "guests-error": undefined}
            />
            {formik.touched.guests && formik.errors.guests ? <div id="guests-error" className="error">{formik.errors.guests}</div>: null}
          </div>
          
          <fieldset className="formFieldContainer seatingOptionsContainer">            
              <legend>Seating options<span aria-label="Required" className="required">*</span></legend>
              <div className="seatingOptionsContainerRadioButtons">
                  <input 
                    type="radio" 
                    id="seatingOption1" 
                    name="seatingOption" 
                    value="Indoor" 
                    checked={formik.values.seatingOption === "Indoor"}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    
                    aria-describedby={formik.touched.seatingOption && formik.errors.seatingOption ? "seatingOption-error": undefined}
                  />
                  <label htmlFor="seatingOption1">Indoor</label>
              </div>
              <div className="seatingOptionsContainerRadioButtons">
                  <input 
                    type="radio" 
                    id="seatingOption2" 
                    name="seatingOption" 
                    value="Outdoor" 
                    checked={formik.values.seatingOption === "Outdoor"}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    aria-describedby={formik.touched.seatingOption && formik.errors.seatingOption ? "seatingOption-error": undefined}
                  />
                  <label htmlFor="seatingOption2">Outdoor</label>
              </div>
              { formik.touched.seatingOption && formik.errors.seatingOption 
                ? <div id="seatingOption-error" className="error">{formik.errors.seatingOption}</div>
                : null
              }
          </fieldset>

          <div className="formFieldContainer occasionContainer">
            <label htmlFor="occasion">Occasion</label>
            <select            
              name="occasion"
              id="occasion"
              value={formik.values.occasion}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}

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
                value={formik.values.comment}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                
              >
                
              </textarea>
              
          </div>

          <Button
            text="Reserve Now"
            type="submit"
            id="reserve_button"
            disabled= { !formik.isValid || formik.isSubmitting } // new step 7
          />
        </form>
      </section>
    )
}

export default BookingForm;