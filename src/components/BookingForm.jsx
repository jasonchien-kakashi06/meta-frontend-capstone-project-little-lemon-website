import { useState, useEffect } from "react";
import Button from "./button/Button";
import "./bookingForm.css";
import { formatTime12Hour } from "../utils/formatTime.js"
import { useNavigate } from "react-router-dom";
import { submitAPI } from "../utils/metaAPI.js";
import { RESERVATION_STORAGE_KEY } from "../utils/storageKeys";
import { UPDATE_RESERVATION_TIMES } from "./BookingPage.jsx";
import { useFormik } from 'formik';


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
  if(!values.fullName) {
    errors.fullName = "Required";
  }

  if(!values.email) {
    errors.email = "Required";
  } else if (!isValidEmail(values.email)) {
    errors.email = "Invalid email address, valid email format: john@example.com"
  }
  // validate the date field
  if(!values.date) {
    errors.date = "Required";
  }

  // validate the guests field
  if (!isValidGuests(values.guests)) {
    errors.guests = "Invalid guest number, please enter a value between 1 to 10";
  }

  return errors;
}

const BookingForm = ({ state, dispatch }) => {
    const formik = useFormik({
      initialValues: {
        fullName: "",
        email: "",
        date: "",
        guests: "1",
        comment: "",
      }, 
      validate,
      onSubmit: values => {
        alert(JSON.stringify(values, null, 2));
      }
    })

    // reservationTime state may be removed down the road due to the `availableTimeReducer in the `BookingPage` 
    const [reservationTime, setReservationTime] = useState("");
    const [seatingOption, setSeatingOption] = useState("");
    const [occasion, setOccasion] = useState("None");


    const navigate = useNavigate();
    
    // previous refactored native form validation
    // commented out for reference purpose
    // const defaultNativeFormValidationHandleSubmit = (e) => {
    //     e.preventDefault();
    //     // if the form is invalid then return immediately
    //     // this is an additional guard
    //     if(!isFormValid) {
    //       return;
    //     }
    //     // console.log("form submitted!");
    //     const reservationData = {
    //       fullName,
    //       email,
    //       date,
    //       reservationTime,
    //       guests,
    //       seatingOption,
    //       occasion,
    //       comment
    //     };

    //     const isSuccess = submitAPI(reservationData);

    //     if(isSuccess) {
    //       // store the reservationData to the localStorage with the related key
    //       localStorage.setItem(RESERVATION_STORAGE_KEY, JSON.stringify(reservationData));
    //       // `replace: true` avoids adding a stale "confirmed" entry the user
    //       // could land back on via Back/Forward without fresh state
    //       navigate("/booking-confirmed", { state: reservationData, replace: true} );
    //     }
    //     // else: stay on the form – we can stay an erro state here later
    // }

    // const handleFullName = (e) => {
    //   const value = e.target.value;
    //   // console.log("handleFullName triggered");
    //   setFullName(value);
    //   // if the new full name value is not empty then we clear the full name error message right away
    //   if(fullNameError && isNotEmpty(value)) {
    //     // console.log("fullNameError && isNotEmpty(value) is true");
    //     // console.log(`fullNameError: ${fullNameError} value: ${value}`);
    //     setFullNameError(""); // reset the full name error message to empty string
    //   }
    // };  
    

    // // 3: one generic `onBlur` handler
    // const handleBlur =(e) => {
    //   const eventTarget = e.target;
    //   console.log("hanbleBlur()");
    //   // console.log(JSON.stringify(eventTarget));
    //   console.log(eventTarget);
    //   console.log(typeof(eventTarget));
    //   const { name } = eventTarget; // e.target returns a string -> "fullName" or "email"
    //   setTouched((prev) => ({ ...prev, [name]: true } ));  // we set the object's key to true  { "fullName": true } or { "email": true }
    // };

    // // 3b: a tiny helper
    // // showError return true if the field is touched && the field has a valid error message
    // const showError = (field) => touched[field] && errors[field];

    // const handleFullNameBlur = () => {
    //   // console.log("onBlur triggered");
    //   // console.log(("handleFullNameBlur triggered"));
    //   if(!isNotEmpty(fullName)) {
    //     // console.log(`full name is empty fullName: ${fullName}`);
    //     // console.log("Full name is required");
    //     setFullNameError("Full name is required");
    //   } else {
    //     // console.log(`full name is NOT empty fullName: ${fullName}`);
    //     setFullNameError("");
    //   }
    // }

    const handleReservationTime = (e) => {
      setReservationTime(e.target.value);
    }

    const handleSeatingOptions = (e) => {
      setSeatingOption(e.target.value);
    }
    const handleOccasion = (e) => {
      setOccasion(e.target.value);
    }

    useEffect(() => {
      // console.log("useEffect hook BookingForm.jsx");
      // console.log("state: ", state);
    }, [])


    
    return (
      <section className="twelveColGrid bookingReservationSection">

        <h2 id="bookingFormTitle">Book Your Reservation</h2>
        <form className="bookingFormGrid" onSubmit={formik.handleSubmit}>  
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
              // required
              // value={fullName}
              // onChange={handleFullName}
              // onBlur={handleFullNameBlur}
              // aria-invalid={fullNameError ? "true": "false"}
              // aria-describedby={fullNameError ? "fullName-error" : undefined }

              // onBlur={handleBlur}
              // aria-invalid={showError("fullName") ? "true": "false" }
              // aria-describedby={showError("fullName") ? "fullName-error" : undefined}
              // formik integration
              value={formik.values.fullName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              aria-invalid={formik.touched.fullName && formik.errors.fullName ? "true": "false" }
              aria-describedby={formik.touched.fullName && formik.errors.fullName ? "fullName-error" : undefined}
            />
            {/* {showError("fullName") && (
              <p id="fullName-error" className="errorMessage" role="alert">
                {errors.fullName}
              </p>
            )} */}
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
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              aria-invalid={formik.touched.date && formik.errors.date ? "true" : "false"}
              aria-describedby={formik.touched.date && formik.errors.date ? "date-error": undefined}
            />

            {formik.touched.date && formik.errors.date ? <div id="date-error" className="error">{formik.errors.date}</div>: null}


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
              onChange={handleReservationTime} 
              // the `options` parameter is not supported in HTML5 
              // has to use other approach such as `FormikSelect`
              // options={state}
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
                // formik integration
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
            // disabled={!isFormValid}
          />
        </form>
      </section>
    )
}

export default BookingForm;