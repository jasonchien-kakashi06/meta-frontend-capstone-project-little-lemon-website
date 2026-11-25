import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from "react-router-dom";

import { RESERVATION_STORAGE_KEY } from '../utils/storageKeys';
import userEvent from "@testing-library/user-event";
import BookingForm from "./BookingForm";
import { validReservationInput } from "./__fixtures__/reservation"
import { UPDATE_RESERVATION_TIMES } from '../utils/reservationActions';
import {updateTimes } from "./BookingPage";

// testing BookingForm localStorage behaviour
describe("BookingForm localStorage behaviour", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("writes reservation data to localStorage on successful form submission", async () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}d>
        <BookingForm state={{reservationList: ["17:00", "18:00"]}} dispatch={jest.fn()} />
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
    await waitFor(() => {
      // get the formData in the localStorage
      const stored = JSON.parse(localStorage.getItem(RESERVATION_STORAGE_KEY));
      // confirm the formData with the localStorage
      expect(stored).toEqual(validReservationInput);
    });
  })


  test("shows full name error after blur, then clears it when valid", async () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <BookingForm state={{reservationList: []}} dispatch={jest.fn()} />
      </MemoryRouter>
    );

    const input = screen.getByLabelText(/full name/i);
    userEvent.click(input);
    userEvent.tab();
    // need to wait for formik's validate function
    // use findByText is it returns a promise
    expect(await screen.findByText(/full name is required/i)).toBeInTheDocument();

    // original code for checking the full name's validation message
    // getByLabelText is synchronous
    // expect(await screen.getByLabelText(/full name is required/i)).toBeInTheDocument();

    userEvent.type(input, "John Doe");
    // need to wait for formik's validate function
    await waitFor(() => expect(screen.queryByText(/full name is required/i)).not.toBeInTheDocument());
  });
})

describe("BooingForm validation and behaviour", () => {
  test("submit button is disabled on an empty form", async () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <BookingForm state={{reservationList: []}} dispatch={jest.fn()} />
      </MemoryRouter>
    );

    const submitButton = screen.getByRole("button", {
      name: /reserve now/i
    });
    await waitFor(() => {
      expect(submitButton).toHaveAttribute("disabled");
    })
  });

  test("invalid full name with 3 white space", async () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <BookingForm state={{reservationList: []}} dispatch={jest.fn()} />
      </MemoryRouter>
    );

    const fullNameField = screen.getByLabelText(/full name/i);
    userEvent.type(fullNameField, "   ");
    userEvent.tab();  // lose the focus on the fullNameField by tabbing

    expect(await screen.findByText(/full name is required/i)).toBeInTheDocument();
  })

  test("valid full name", async () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <BookingForm state={{reservationList: []}} dispatch={jest.fn()} />
      </MemoryRouter>
    );

    const fullNameField = screen.getByLabelText(/full name/i);
    userEvent.type(fullNameField, "John Doe");
    userEvent.tab();  // lose the focus on the fullNameField by tabbing

    await waitFor(() => expect(screen.queryByText(/full name is required/i)).not.toBeInTheDocument());
  })

  test("invalid email", async () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <BookingForm state={{reservationList: []}} dispatch={jest.fn()} />
      </MemoryRouter>
    );
    const invalidEmail = "123@";
    const emailField = screen.getByLabelText(/Email/i);
    userEvent.type(emailField, invalidEmail);
    userEvent.tab(); 

    expect(await screen.findByText(/Invalid email address, valid email format: john@example.com/i)).toBeInTheDocument();
  })

  test("valid email", async () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <BookingForm state={{reservationList: []}} dispatch={jest.fn()} />
      </MemoryRouter>
    );
    const valid = "john@example.com";
    const emailField = screen.getByLabelText(/Email/i);
    userEvent.type(emailField, valid);
    userEvent.tab(); 

    await waitFor(() => expect(screen.queryByText(/Invalid email address, valid email format: john@example.com/i)).not.toBeInTheDocument());
  })

  test("time select is disabled until a date is chosen", async () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <BookingForm state={{reservationList: []}} dispatch={jest.fn()} />
      </MemoryRouter>
    );

    // original 
    // expect(screen.getByLabelText(/choose reservation time/i)).toBeDisabled();

    // new for fixing the `act(...)` console.error caused by formik
    await waitFor(() => expect(screen.getByLabelText(/choose reservation time/i)).toBeDisabled());
  });

  test("changing the date dispatches UPDATE_RESERVATION_TIMES and resets the time", async () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <BookingForm state={{reservationList: ["17:00", "18:00"]}} dispatch={jest.fn()} />
      </MemoryRouter>
    )
    const date = screen.getByLabelText(/choose reservation date/i);
    const time = screen.getByLabelText(/choose reservation time/i);

    fireEvent.change(date, {
      target: { value: "2026-12-01" }
    })
    userEvent.selectOptions(time, "17:00");
    expect(time).toHaveValue("17:00");

    fireEvent.change(date, {
      target: { value: "2026-12-02" }
    })

    await waitFor(() => expect(time).toHaveValue(""));

  })
  // edge case for useReducer the state will return base is when payload is empty
  test("updateTimes returns the same state when the payload is empty", () => {
    const state = { reservationList: ["17:00"] };
    expect(updateTimes(state, { type: UPDATE_RESERVATION_TIMES, payload: "" })).toBe(state);
  })

})