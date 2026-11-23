import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from "react-router-dom";

import { RESERVATION_STORAGE_KEY } from '../utils/storageKeys';
import userEvent from "@testing-library/user-event";
import BookingForm from "./BookingForm";
import { validReservationInput } from "./__fixtures__/reservation"

// testing BookingForm localStorage behaviour
describe("BookingForm localStorage behaviour", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("writes reservation data to localStorage on successful submit", async () => {
    render(
      <MemoryRouter>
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
      <MemoryRouter>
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