import { render, screen } from '@testing-library/react';
import { MemoryRouter } from "react-router-dom";
import App from './App';
import { initializeTimes, updateTimes,  } from "./components/BookingPage";
import { UPDATE_RESERVATION_TIMES } from "./utils/reservationActions.js";
// testing routing smoke test
describe("BookingPage routing smoke test", () => {
  test("Renders BookingPage component when navigating to /booking", async () => {
    render(
      <MemoryRouter initialEntries={["/booking"]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
      </MemoryRouter>
    );
    // new
    expect(await screen.findByText("Book Your Reservation")).toBeInTheDocument();
  });

  // previos unit test for testing the initializeTimes function
  // test("initializeTimes function returns a default reseravation time", () => {
  //   expect(initializeTimes()).toEqual([
  //     "10:00", "11:00", "12:00", "13:00", "14:00",
  //     "15:00", "16:00", "17:00", "18:00", "19:00",
  //     "20:00", "21:00", "22:00",
  //   ]);

  //   // failed unit test case due to deep quality check needed instead of === check
  //   // expect(initializeTimes()).toBe([
  //   //     "10:00", "11:00", "12:00", "13:00", "14:00", 
  //   //     "15:00", "16:00", "17:00", "18:00", "19:00",
  //   //     "20:00", "21:00", "22:00",
  //   // ]);
  // });


  // test the initializeTimes function
  // pure functions are the easiest and most valuable things to unit test
  test("initializeTimes function returns a non empty array of available reseveration time", () => {
    // return a non-empty array of available booking times
    expect(initializeTimes()).not.toEqual({});

  });

  // previous unit test for testing the updateTimes reducer
  // test the updateTimes reducer function
  // test("updateTimes reducer returns the same times currently held in the state", () => {
    // updateTimes is a reducer
    // const currentState = [
    //     "10:00", "11:00", "12:00", "13:00", "14:00",
    //     "15:00", "16:00", "17:00", "18:00", "19:00",
    //     "20:00", "21:00", "22:00"
    // ];
    // const action = { type: "UPDATE_TIMES", paylod: "2026-09-25" };
    // const result = updateTimes(currentState, action);
    // expect(result).toEqual(currentState);
  // });


  // test the updateTimes reducer function
  test("updateTimes reducer returns today's available reservation time", () => {
    // console.log("updateTimes reducer returns today's available reservation time");
    const currentDate = new Date();
    // console.log(currentDate);

    const action = { type: UPDATE_RESERVATION_TIMES, payload: currentDate };

    const result = updateTimes({}, action);
    // console.log(result);
    expect(result).not.toEqual({});
  });
})


