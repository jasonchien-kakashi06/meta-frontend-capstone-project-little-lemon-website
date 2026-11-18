import { useReducer } from "react";
import BookingForm from "./BookingForm";
import BookingHero from "./sections/BookingHero";
import { fetchAPI } from "../utils/metaAPI.js"
import { UPDATE_RESERVATION_TIMES } from "../utils/reservationActions.js";

// export the function for ease of unit testing
export function initializeTimes() {
        // use the `fetchAPI()` fucntion to return the available times for today's date.
        const availableReservationTimeForToday = fetchAPI(new Date());
        return {
            reservationList: availableReservationTimeForToday
        };
};


// updateTime is the reducer
export function updateTimes(state, action) {
    // console.log("updateTimes reducer");
    // update the state based on the action object's type
    switch(action.type) {
        case UPDATE_RESERVATION_TIMES: {
            const selectedDate = action.payload;
            // edge case check if the payload is empty or falsy
            // return the state as in
            if(!selectedDate) {
                return state;
            } else {
                // fetchAPI() => return an array of time in string with the `selectedDate` as the parameter
                const reservationTimes = fetchAPI(selectedDate); 
                const newState = {
                    ...state,
                    reservationList: reservationTimes,
                }
                // console.log(newState);
                return newState;
            }
        }
        // default state, return state as is
        // in our case we are not throwing an error message
        default:
            console.log("default case");
            return state;
    }
}

const BookingPage = () => {

    // state default value is `[]` which is an empty array
    // the state will be initialized by the returned value of `initializeTimes` function
    const [state, dispatch] = useReducer(
        updateTimes, 
        { reservationList: [] }, 
        initializeTimes
    );

    return (
        <>
            <BookingHero />
            <BookingForm
                state = { state }
                dispatch = { dispatch }
            />
        </>
    );
} 

export default BookingPage;