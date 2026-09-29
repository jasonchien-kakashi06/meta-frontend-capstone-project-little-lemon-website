import { useReducer } from "react";
import BookingForm from "./BookingForm";
import BookingHero from "./sections/BookingHero";
import { fetchAPI, submitAPI } from "../utils/metaAPI.js"

// export the function for ease of unit testing
export function initializeTimes() {
        // use the `fetchAPI()` fucntion to return the available times for today's date.
        const date = new Date();
        const availableReservationTimeForToday = fetchAPI(date);
        return availableReservationTimeForToday;
};

// updateTime is the reducer
export function updateTimes(state, action) {
    switch(action.type) {
        // "for now" just return the same times (state) regardless of date
        case "UPDATE_TIMES":
            // [ACTION NEEDED] remember to remove during clean up
            // code smell for production since reducer is suppose to be side-effect-free (pure fucntion)
            // console.log("updateTimes reducer state: ", state)
            // action.payload
            console.log("action");
            console.log(action);
            console.log("action.payload");
            console.log(action.payload);
        
            // call the fetchAPI
            // console.log(`fetchAPI(${action.payload})`);
            const newReservationTimes = fetchAPI(action.payload);
            console.log(newReservationTimes);

            // state = { ...state,  payload: newReservationTimes };
            state = newReservationTimes;
            console.log("state");
            console.log(state);
            return state;
        default:
            return state;
    }
}

const BookingPage = () => {

    // state default value is `[]` which is an empty array
    // the state will be initialized by the returned value of `initializeTimes` function
    const [availableTimes, dispatch] = useReducer(updateTimes, [], initializeTimes);

    return (
        <>
            <BookingHero />
            {/* <BookingForm 
                availableTimes = {state.availableTimes}
                updateTimes = {updateTimes}
            /> */}
            <BookingForm
                availableTimes = { availableTimes }
                dispatch = { dispatch }
            />
        </>
    );
} 

export default BookingPage;