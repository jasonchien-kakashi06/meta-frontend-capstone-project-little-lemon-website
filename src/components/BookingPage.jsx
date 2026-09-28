import { useReducer } from "react";
import BookingForm from "./BookingForm";
import BookingHero from "./sections/BookingHero";

// export the function for ease of unit testing
export function initializeTimes() {
        return [
            "10:00",
            "11:00",
            "12:00",
            "13:00",
            "14:00",
            "15:00",
            "16:00",
            "17:00",
            "18:00",
            "19:00",
            "20:00",
            "21:00",
            "22:00",
        ]
};

// updateTime is the reducer
export function updateTimes(state, action) {
    switch(action.type) {
        // "for now" just return the same times (state) regardless of date
        case "UPDATE_TIMES":
            // [ACTION NEEDED] remember to remove during clean up
            // code smell for production since reducer is suppose to be side-effect-free (pure fucntion)
            // console.log("updateTimes reducer state: ", state)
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