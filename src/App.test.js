import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from "react-router-dom";
import App from './App';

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
test("Test the initializeTimes function in the BookingPage component", () => {
  render(
    <MemoryRouter initialEntries={["/booking"]}>
      <App />
    </MemoryRouter>
  );
});

// test the updateTimes function



