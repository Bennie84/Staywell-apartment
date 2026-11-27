import { useEffect, useState } from "react";
import { Link, Route, Routes } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import "./App.css";
import { initialApartments, initialBookings } from "./data";
import { isRangeAvailable, nightsBetween } from "./availability";
import { shortId, storage, today } from "./utils";
import { completeDemoPayment } from "./demoPayments";
import { HomePage } from "./pages/HomePage";
import { ExplorePage } from "./pages/ExplorePage";
import { ApartmentPage } from "./pages/ApartmentPage";
import { BookingPage, ConfirmationPage } from "./pages/BookingFlow";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { AdminPage } from "./admin/AdminPage";
import { PageShell } from "./components/SiteChrome";

const loadApartments = () => {
  const saved = storage.get("apartments", initialApartments);
  return saved.map((apartment) => {
    if (apartment.location === "Gwarinpa, Abuja") return apartment;
    const updatedLocation = initialApartments.find(
      (item) => item.id === apartment.id,
    );
    return {
      ...apartment,
      area: "Gwarinpa",
      address: "Gwarinpa, Abuja",
      location: "Gwarinpa, Abuja",
      lat: updatedLocation?.lat ?? 9.1072,
      lng: updatedLocation?.lng ?? 7.3978,
    };
  });
};

function App() {
  const [apartments, setApartments] = useState(loadApartments);
  const [bookings, setBookings] = useState(() =>
    storage.get("bookings", initialBookings),
  );
  const [blockedDates, setBlockedDates] = useState(() =>
    storage.get("blockedDates", []),
  );
  const [favorites, setFavorites] = useState(() =>
    storage.get("favorites", []),
  );
  useEffect(() => storage.set("apartments", apartments), [apartments]);
  useEffect(() => storage.set("bookings", bookings), [bookings]);
  useEffect(() => storage.set("blockedDates", blockedDates), [blockedDates]);
  useEffect(() => storage.set("favorites", favorites), [favorites]);
  const toggleFavorite = (id) =>
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  const createBooking = (apartment, details) => {
    if (!details.name && !details.guestName)
      return { error: "Please enter your name to continue." };
    if (!details.email || !details.phone)
      return { error: "Please enter your email and phone number." };
    if (
      !details.checkIn ||
      !details.checkOut ||
      details.checkIn < today() ||
      details.checkOut <= details.checkIn
    )
      return { error: "Choose valid check-in and check-out dates." };
    if (Number(details.guests) > apartment.guests)
      return { error: `This stay welcomes up to ${apartment.guests} guests.` };
    if (
      !isRangeAvailable(
        apartment.id,
        details.checkIn,
        details.checkOut,
        bookings,
        blockedDates,
      )
    )
      return {
        error:
          "Those dates are no longer available. Please choose another date range.",
      };
    const booking = {
      id: shortId(),
      apartmentId: apartment.id,
      guestName: details.guestName || details.name,
      email: details.email,
      phone: details.phone,
      checkIn: details.checkIn,
      checkOut: details.checkOut,
      guests: Number(details.guests),
      total: apartment.price * nightsBetween(details.checkIn, details.checkOut),
      status: "pending_payment",
      paymentStatus: "unpaid",
      createdAt: today(),
    };
    const updatedBookings = [booking, ...bookings];
    storage.set("bookings", updatedBookings);
    setBookings(updatedBookings);
    return { id: booking.id };
  };
  const payDemoBooking = (bookingId, method) => {
    const result = completeDemoPayment(
      bookings,
      blockedDates,
      bookingId,
      method,
    );
    if (result.error) return result;
    storage.set("bookings", result.bookings);
    setBookings(result.bookings);
    return { booking: result.booking };
  };
  return (
    <Routes>
      <Route
        path="/"
        element={
          <HomePage
            apartments={apartments}
            bookings={bookings}
            blockedDates={blockedDates}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        }
      />
      <Route
        path="/explore"
        element={
          <ExplorePage
            apartments={apartments}
            bookings={bookings}
            blockedDates={blockedDates}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        }
      />
      <Route
        path="/apartment/:id"
        element={
          <ApartmentPage
            apartments={apartments}
            bookings={bookings}
            blockedDates={blockedDates}
          />
        }
      />
      <Route
        path="/booking/:id"
        element={
          <BookingPage apartments={apartments} onReserve={createBooking} />
        }
      />
      <Route
        path="/confirmation/:id"
        element={
          <ConfirmationPage
            bookings={bookings}
            apartments={apartments}
            onPayment={payDemoBooking}
          />
        }
      />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route
        path="/admin/*"
        element={
          <AdminPage
            apartments={apartments}
            setApartments={setApartments}
            bookings={bookings}
            setBookings={setBookings}
            blockedDates={blockedDates}
            setBlockedDates={setBlockedDates}
          />
        }
      />
      <Route
        path="*"
        element={
          <PageShell>
            <div className="not-found">
              <h1>That page got away.</h1>
              <Link to="/" className="text-link">
                Back to home <ArrowRight size={16} />
              </Link>
            </div>
          </PageShell>
        }
      />
    </Routes>
  );
}

export default App;
