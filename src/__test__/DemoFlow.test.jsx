import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";
import App from "../App";
import { rentalDays, defaultTrip } from "../demoData";
beforeEach(()=>{window.scrollTo=jest.fn()});
test("daily estimate rounds partial days and rejects reversed dates",()=>{
  const trip=defaultTrip();
  expect(rentalDays(trip)).toBe(3);
  expect(rentalDays({...trip,returnTime:"11:00"})).toBe(4);
  expect(rentalDays({...trip,end:trip.start,returnTime:"09:00"})).toBe(0);
});
test("search, filter, choose and confirm a local demo reservation",()=>{
  render(<MemoryRouter><App/></MemoryRouter>);
  fireEvent.click(screen.getByRole("button",{name:"Find available cars"}));
  expect(screen.getByRole("heading",{name:/Find your next ride/})).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button",{name:"SUV"}));
  expect(screen.getByText("1 vehicle · 3 rental days")).toBeInTheDocument();
  expect(screen.queryByRole("heading",{name:"VW Golf 6"})).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button",{name:"Select"}));
  expect(screen.getByText("Estimated total")).toBeInTheDocument();
  expect(screen.getByText("$150")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button",{name:"Continue"}));
  fireEvent.change(screen.getByLabelText("Driver name"),{target:{value:"Demo Driver"}});
  fireEvent.click(screen.getByRole("button",{name:"Confirm demo reservation"}));
  expect(screen.getByRole("heading",{name:/You're ready to roll/})).toBeInTheDocument();
  expect(screen.getByText("This is a sample reservation. No booking, payment, or email was sent.")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button",{name:"Back to home"}));
  expect(screen.getByRole("heading",{name:/Go further/})).toBeInTheDocument();
});
test("a direct reservation URL prompts the user to select a vehicle",()=>{
  render(<MemoryRouter initialEntries={["/reserve"]}><App/></MemoryRouter>);
  expect(screen.getByRole("heading",{name:"Choose your car first."})).toBeInTheDocument();
});
