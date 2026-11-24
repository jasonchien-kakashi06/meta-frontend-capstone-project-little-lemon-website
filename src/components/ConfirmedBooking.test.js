import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from "react-router-dom";

import { RESERVATION_STORAGE_KEY } from '../utils/storageKeys';
import ConfirmedBooking from "./ConfirmedBooking";
import { mockReservation } from "./__fixtures__/reservation";

describe("ConfirmedBooking data source fallback", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("branch 1: renders using router location.state when present", () => {
    render(
      <MemoryRouter initialEntries={[{ pathname: "/booking-confirmed", state: mockReservation}]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <ConfirmedBooking />
      </MemoryRouter>
    )
    expect(screen.getByText(/john doe/i)).toBeInTheDocument();
  });

  test("branch 2: falls back to localStorage when location.state is missing (e.g. refresh)", () => {
    localStorage.setItem(RESERVATION_STORAGE_KEY, JSON.stringify(mockReservation));

    render(
      <MemoryRouter initialEntries={["/booking-confirmed"]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <ConfirmedBooking />
      </MemoryRouter>
    );

    expect(screen.getByText(/john doe/i)).toBeInTheDocument();
  });

  test("branch 3: redirects to /booking when neither state nor localStorage data exists", () => {
    render(
      <MemoryRouter initialEntries={["/booking-confirmed"]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Routes> 
          <Route path="/booking-confirmed" element={<ConfirmedBooking />} />
          <Route path="/booking" element={<div>Book Your Reservation</div>} />
        </Routes>
      </MemoryRouter>
    );
    expect(screen.getByText(/book your reservation/i)).toBeInTheDocument();
  })
})