import { useReducer } from "react";
import BookingForm from "./BookingForm";
import BookingHero from "./sections/BookingHero";
import { fetchAPI } from "../utils/metaAPI.js"

// export the function for ease of unit testing
export function initializeTimes() {
        // use the `fetchAPI()` fucntion to return the available times for today's date.
        const availableReservationTimeForToday = fetchAPI(new Date());
        return {
            reservationList: availableReservationTimeForToday
        };
};

export const UPDATE_RESERVATION_TIMES = "UPDATE_RESERVATION_TIMES"

// updateTime is the reducer
export function updateTimes(state, action) {
    switch(action.type) {
        case UPDATE_RESERVATION_TIMES: {
            const selectedDate = action.payload;
            // edge case check if the payload is empty or falsy
            // return the state as in
            if(!selectedDate) {
                return state;
            } else {
                const reservationTimes = fetchAPI(selectedDate); 
                return {
                    ...state,
                    reservationList: reservationTimes,
                }
            }
        }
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