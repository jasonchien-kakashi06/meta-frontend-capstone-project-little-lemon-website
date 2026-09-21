import { useReducer } from "react";
import BookingForm from "./BookingForm";
import BookingHero from "./sections/BookingHero";

const BookingPage = () => {

    // initialize the state values for `availableTimes` prop in the reducer's state
    const initialState = {
        availableTimes: [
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
            "22:00"
        ]
    };
    
    const availableTimeReducer = (state, action) => {
        switch (action.type) {
            case "UPDATE_TIMES":
                return { ...state, availableTimes: action.payload };
            default:
                return state;
        }
    };

    const [state, dispatch] = useReducer(availableTimeReducer, initialState);

    // handle the state change
    // value is coming from BookingForm's date field
    const updateTimes = (date) => {
        // change the availableTimes based on the selected date
        // for now, the function can return the same available times regardless of the date
        
        try {
            const availableTimes = state.availableTimes;
            // console.log("BookingPage.jsx", { availableTimes });
            dispatch({ type: "UPDATE_TIMES", payload: availableTimes });
        } catch(error) {
            console.error("Error updating available times:", error);
        }
    }
    return (
        <>
            <BookingHero />
            <BookingForm 
                availableTimes = {state.availableTimes}
                updateTimes = {updateTimes}
            />
        </>
        
    );
} 

export default BookingPage;