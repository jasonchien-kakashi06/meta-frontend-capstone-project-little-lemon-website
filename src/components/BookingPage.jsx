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
        case "UPDATE_TIMES": {
            const selectedDate = action.payload;
            // edge case check if the payload is empty or falsy
            if(!selectedDate) {
                return state;
            } else {
                return fetchAPI(selectedDate);
            }
        }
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