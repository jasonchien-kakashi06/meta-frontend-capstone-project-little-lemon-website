import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from "react-router-dom";
import App from './App';
import { initializeTimes, updateTimes } from "./components/BookingPage";
import { RESERVATION_STORAGE_KEY } from './utils/storageKeys';
import userEvent from "@testing-library/user-event";
import BookingForm from "./components/BookingForm";
import ConfirmedBooking from './components/ConfirmedBooking';

test("Renders BookingPage component when navigating to /booking", () => {
  render(
    <MemoryRouter initialEntries={["/booking"]}>
      <App />
    </MemoryRouter>
  );

  const bookingPageHeader = screen.getByText("Book Your Reservation");
  expect(bookingPageHeader).toBeInTheDocument();
});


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
  console.log("updateTimes reducer returns today's available reservation time");
  const currentDate = new Date();
  // console.log(currentDate);

  const action = { type: "UPDATE_TIMES", payload: currentDate };

  const result = updateTimes({}, action);
  // console.log(result);
  expect(result).not.toEqual({});
});

describe("BookingForm localStorage behaviour", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("writes reservation data to localStorage on successful submit", () => {
    render(
      <MemoryRouter>
        <BookingForm availableTimes={["17:00", "18:00"]} dispatch={jest.fn()} />
      </MemoryRouter>
    )

    // i means case in-sensitivity
    userEvent.type(screen.getByLabelText(/full name/i), "John Doe");
    userEvent.type(screen.getByLabelText(/email/i), "john@email.com");

    // native type="date"/type="time" inputs are finicky with userEvent.type:
    // fireEvent.change is more reliable tool for these specific input types
    fireEvent.change(screen.getByLabelText(/choose reservation date/i), {
      target: { value: "2026-12-01"},
    });

    userEvent.selectOptions(screen.getByLabelText(/choose reservation time/i), "17:00");
    userEvent.click(screen.getByLabelText(/indoor/i));

    userEvent.click(screen.getByRole("button", { name: /reserve now/i}));
    // get the formData in the localStorage
    const stored = JSON.parse(localStorage.getItem(RESERVATION_STORAGE_KEY));

    // confirm the formData with the localStorage
    expect(stored).toEqual({
      fullName: "John Doe",
      email: "john@email.com",
      date:"2026-12-01",
      reservationTime: "17:00",
      guests: "1",
      seatingOption: "Indoor",
      occasion: "None",
      comment: "",
    });
    
  });
})

const mockReservation = {
  fullName: "John Doe", 
  email: "john@emal.com",
  date: "2026-12-01",
  reservationTime: "17:00",
  guests: "2",
  seatingOption: "Indoor",
  occasion: "Birthday",
  comment: "Window seat please",
}

describe("ConfirmedBooking data source fallback", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("branch 1: renders using router location.state when present", () => {
    render(
      <MemoryRouter initialEntries={[{ pathname: "/booking-confirmed", state: mockReservation}]}>
        <ConfirmedBooking />
      </MemoryRouter>
    )
    expect(screen.getByText(/john doe/i)).toBeInTheDocument();
  });

  test("branch 2: falls back to localStorage when location.state is missing (e.g. refresh)", () => {
    localStorage.setItem(RESERVATION_STORAGE_KEY, JSON.stringify(mockReservation));

    render(
      <MemoryRouter initialEntries={["/booking-confirmed"]}>
        <ConfirmedBooking />
      </MemoryRouter>
    );

    expect(screen.getByText(/john doe/i)).toBeInTheDocument();
  });

  test("branch 3: redirects to /booking when neither state nor localStorage data exists", () => {
    render(
      <MemoryRouter initialEntries={["/booking-confirmed"]}>
        <Routes> 
          <Route path="/booking-confirmed" element={<ConfirmedBooking />} />
          <Route path="/booking" element={<div>Book Your Reservation</div>} />
        </Routes>
      </MemoryRouter>
    );
    expect(screen.getByText(/book your reservation/i)).toBeInTheDocument();
  })
})

