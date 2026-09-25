import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from "react-router-dom";
import App from './App';
import { initializeTimes, updateTimes } from "./components/BookingPage";

// test('renders learn react link', () => {
//   render(<App />);
//   const linkElement = screen.getByText(/learn react/i);
//   expect(linkElement).toBeInTheDocument();
// });

test("Renders BookingPage component when navigating to /booking", () => {
  render(
    <MemoryRouter initialEntries={["/booking"]}>
      <App />
    </MemoryRouter>
  );

  const bookingPageHeader = screen.getByText("Book Your Reservation");
  expect(bookingPageHeader).toBeInTheDocument();
});


// test the initializeTimes function
// pure functions are the easiest and most valuable things to unit test
test("initializeTimes function returns the default list of available reservation times", () => {
  expect(initializeTimes()).toEqual([
    "10:00", "11:00", "12:00", "13:00", "14:00",
    "15:00", "16:00", "17:00", "18:00", "19:00",
    "20:00", "21:00", "22:00",
  ]);

  // failed unit test case due to deep quality check needed instead of === check
  // expect(initializeTimes()).toBe([
  //     "10:00", "11:00", "12:00", "13:00", "14:00", 
  //     "15:00", "16:00", "17:00", "18:00", "19:00",
  //     "20:00", "21:00", "22:00",
  // ]);
});

// test the updateTimes reducer function
test("updateTimes reducer returns the same times currently held in the state", () => {
  // updateTimes is a reducer
  const currentState = [
      "10:00", "11:00", "12:00", "13:00", "14:00",
      "15:00", "16:00", "17:00", "18:00", "19:00",
      "20:00", "21:00", "22:00"
  ];
  const action = { type: "UPDATE_TIMES", paylod: "2026-09-25" };
  const result = updateTimes(currentState, action);
  expect(result).toEqual(currentState);
  
});


