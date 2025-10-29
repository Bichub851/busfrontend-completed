import React, { useState, useEffect } from "react";
import "./Bookbuses.css";

const Bookbuses = () => {
  const [buses, setBuses] = useState([]);
  const [selectedBus, setSelectedBus] = useState(null);
  const [bookingForm, setBookingForm] = useState({
    name: "",
    phone: "",
    age: "",
    gender: "",
    date: "",
  });
  console.log(bookingForm);
  


  const [bookings, setBookings] = useState([]);

  // Load buses and existing bookings from localStorage
  useEffect(() => {
    try {
      const storedBuses = JSON.parse(localStorage.getItem("buses")) || [];
      setBuses(storedBuses);

      const storedBookings = JSON.parse(localStorage.getItem("bookings")) || [];
      setBookings(storedBookings);
    } catch {
      console.error("Error reading localStorage");
    }
  }, []);

  // Save bookings to localStorage when updated
  useEffect(() => {
    localStorage.setItem("bookings", JSON.stringify(bookings));
  }, [bookings]);

  const handleBookClick = (bus) => {
    setSelectedBus(bus);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookingForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmitBooking = (e) => {
    e.preventDefault();
    const { name, phone, age, gender, date } = bookingForm;

    if (!name || !phone || !age || !gender || !date) {
      alert("⚠️ Please fill all booking details!");
      return;
    }

    if (!/^\d{10}$/.test(phone)) {
      alert("⚠️ Phone number must be 10 digits!");
      return;
    }

    if (age < 1) {
      alert("⚠️ Age must be greater than 0!");
      return;
    }

    const newBooking = {
      id: Date.now(),
      ...bookingForm,
      busName: selectedBus.name,
      from: selectedBus.locationfrom,
      to: selectedBus.locationto,
    };

    setBookings((prev) => [...prev, newBooking]);
    alert(`🎉 Ticket booked successfully for ${name}`);
    setSelectedBus(null);
    setBookingForm({ name: "", phone: "", age: "", gender: "", date: "" });
  };

  // //api call bookbus
  // const addbusbook = async ()=>{
  //     const {name,phone, age, gender, date} = bookingForm
  //     if (name && phone && age && gender && date){
  //      const result = await addResumeAPI(bookingForm)
  //      console.log(result);
       
  //     }else{
  //       alert("error")
  //     }
  //   } 

  return (
    <div className="bookbuses-container">
      <h2>Book Buses</h2>

      {buses.length === 0 ? (
        <p className="no-buses">No buses available. Please ask the bus operator to add buses.</p>
      ) : (
        <table className="buses-table">
          <thead>
            <tr>
              <th>Bus Name</th>
              <th>From</th>
              <th>To</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {buses.map((bus) => (
              <tr key={bus.id || bus.name}>
                <td>{bus.name}</td>
                <td>{bus.locationfrom}</td>
                <td>{bus.locationto}</td>
                <td>
                  <button className="book-btn" onClick={() => handleBookClick(bus)}>
                    Book
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {selectedBus && (
        <div className="booking-form-container">
          <h3>Booking for {selectedBus.name}</h3>
          <form onSubmit={handleSubmitBooking}>
            <input
              type="text"
              name="name"
              placeholder="Passenger Name"
              value={bookingForm.name}
              onChange={handleChange}
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={bookingForm.phone}
              onChange={handleChange}
              required
              maxLength="10"
            />
            <input
              type="number"
              name="age"
              placeholder="Age"
              value={bookingForm.age}
              onChange={handleChange}
              required
              min="1"
            />
            <select name="gender" value={bookingForm.gender} onChange={handleChange} required>
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
            <input
              type="date"
              name="date"
              value={bookingForm.date}
              onChange={handleChange}
              required
              min={new Date().toISOString().split("T")[0]}
            />
            <button  type="submit" className="confirm-btn">
              Confirm Booking
            </button>
          </form>
        </div>
      )}

      {bookings.length > 0 && (
        <div className="bookings-table-container">
          <h3>Booked Tickets</h3>
          <table className="bookings-table">
            <thead>
              <tr>
                <th>Passenger</th>
                <th>Phone</th>
                <th>Age</th>
                <th>Gender</th>
                <th>Bus</th>
                <th>From</th>
                <th>To</th>
                <th>Travel Date</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td>{b.name}</td>
                  <td>{b.phone}</td>
                  <td>{b.age}</td>
                  <td>{b.gender}</td>
                  <td>{b.busName}</td>
                  <td>{b.from}</td>
                  <td>{b.to}</td>
                  <td>{b.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Bookbuses;
