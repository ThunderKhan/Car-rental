import { CAR_DATA } from "./components/CarData";

const categories = ["Compact", "Compact", "Sedan", "Sedan", "SUV", "Sedan"];
export const cars = CAR_DATA.flat().map((car, i) => ({
  ...car, id: ["golf", "audi", "camry", "bmw", "glk", "passat"][i],
  category: categories[i], picture: car.img, price: Number(car.price)
}));
export const locations = ["Belgrade", "Novi Sad", "Niš", "Kragujevac", "Subotica"];
export const dateString = (date) => {
  const y = date.getFullYear(), m = String(date.getMonth() + 1).padStart(2, "0"), d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};
export function defaultTrip() {
  const start = new Date();
  start.setDate(start.getDate() + 1);
  const end = new Date(start);
  end.setDate(end.getDate() + 3);
  return { pickup: locations[0], dropoff: locations[0], start: dateString(start), end: dateString(end), time: "10:00", returnTime: "10:00" };
}
export function rentalDays(trip) {
  if (!trip.start || !trip.end) return 0;
  const hours = (Date.parse(trip.end + "T" + trip.returnTime + "Z") - Date.parse(trip.start + "T" + trip.time + "Z")) / 3600000;
  return hours > 0 ? Math.ceil(hours / 24) : 0;
}
export const money = (value) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
export const prettyDate = (value) => value ? new Date(value + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "";
