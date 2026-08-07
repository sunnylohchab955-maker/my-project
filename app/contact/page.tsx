 "use client";

import "./contact.css";
import { supabase } from "@/lib/supabase";
import {
  Clock3,
  Video,
  Globe,
  BadgeCheck,
  ArrowLeft,
  CalendarDays,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
export default function ContactPage() {


  const today = new Date();

  const [currentMonth, setCurrentMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );

  const [selectedDate, setSelectedDate] =
    useState<Date | null>(null);

  const [selectedTime, setSelectedTime] =
    useState("");

  const [step, setStep] = useState(1);

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [phone, setPhone] = useState("");

  const [company, setCompany] = useState("");

  const [service, setService] = useState("");

  const [budget, setBudget] = useState("");

  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    budget: "",
  });

  const [bookedTimes, setBookedTimes] = useState<string[]>([]);

  function validateForm() {

    const newErrors = {
      name: "",
      email: "",
      phone: "",
      service: "",
      budget: "",
    };

    let valid = true;

    if (!name.trim()) {
      newErrors.name = "Please enter your name.";
      valid = false;
    }

    if (!email.trim()) {
      newErrors.email = "Please enter your email.";
      valid = false;
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      newErrors.email = "Please enter a valid email.";
      valid = false;
    }

    if (!phone.trim()) {
      newErrors.phone = "Please enter your phone.";
      valid = false;
    } else if (
      !/^[0-9]{10}$/.test(phone.replace(/\D/g, ""))
    ) {
      newErrors.phone =
        "Please enter a valid 10-digit phone number.";
      valid = false;
    }

    if (!service) {
      newErrors.service = "Please select a service.";
      valid = false;
    }

    if (!budget) {
      newErrors.budget = "Please select a budget.";
      valid = false;
    }

    setErrors(newErrors);

    return valid;
  }

  const availableTimes = [

    "09:00 AM",
    "09:30 AM",

    "10:00 AM",
    "10:30 AM",

    "11:00 AM",
    "11:30 AM",

    "01:00 PM",
    "01:30 PM",

    "02:00 PM",
    "02:30 PM",

    "03:00 PM",
    "03:30 PM",

    "04:00 PM",
    "04:30 PM",

  ];

  const calendarDays = useMemo(() => {

    const year = currentMonth.getFullYear();

    const month = currentMonth.getMonth();

    const firstDay = new Date(
      year,
      month,
      1
    ).getDay();

    const daysInMonth = new Date(
      year,
      month + 1,
      0
    ).getDate();

    const items = [];

    for (let i = 0; i < firstDay; i++) {
      items.push(null);
    }

    for (let i = 1; i <= daysInMonth; i++) {
      items.push(new Date(year, month, i));
    }

    return items;

  }, [currentMonth]);

  const previousMonth = () => {

    setCurrentMonth(
      new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth() - 1,
        1
      )
    );

  };

  const nextMonth = () => {

    setCurrentMonth(
      new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth() + 1,
        1
      )
    );

  };

  const visibleTimes = availableTimes.filter((time) => {

  // Hide booked slots
  if (
    bookedTimes.some(
      (t) => t.trim().toUpperCase() === time.trim().toUpperCase()
    )
  ) {
    return false;
  }

  // Show all slots until a date is selected
  if (!selectedDate) return true;

  // If selected date is NOT today, show remaining slots
  const now = new Date();

  if (
    now.toDateString() !==
    selectedDate.toDateString()
  ) {
    return true;
  }

  // For today, hide past times
  const [clock, period] = time.split(" ");

  let [hour, minute] = clock.split(":").map(Number);

  if (period === "PM" && hour !== 12) hour += 12;
  if (period === "AM" && hour === 12) hour = 0;

  const slot = new Date();

  slot.setHours(hour, minute, 0, 0);

  return slot > now;

});

  console.log(step);


  useEffect(() => {
  if (!selectedDate) return;

  async function loadAvailability() {
    const dateObj = selectedDate!;

const year = dateObj.getFullYear();
const month = String(dateObj.getMonth() + 1).padStart(2, "0");
const day = String(dateObj.getDate()).padStart(2, "0");

const date = `${year}-${month}-${day}`;

    const res = await fetch(
      `/api/availability?date=${date}`
    );

    const events = await res.json();

    const booked = events.map((event: any) => {
  const start = new Date(event.start);

  const formatted = start.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  });

  return formatted.toUpperCase();
});

console.log("Booked:", booked);



    setBookedTimes(booked);
    console.log("Booked Times:", booked);
  console.log("Booked:", booked);
  }



  loadAvailability();

}, [selectedDate]);


  async function confirmBooking() {

  const { error } = await supabase
    .from("bookings")
    .insert([
      {
        name,
        email,
        phone,
        company,
        service,
        budget,
        message,
        booking_date: selectedDate
          ?.toISOString()
          .split("T")[0],

        booking_time: selectedTime,

        status: "Pending",
      },
    ]);

  if (error) {
    console.error(error);
    alert("Something went wrong.");
    return;
  }
await fetch("/api/send-email", {

  method: "POST",

  headers: {
    "Content-Type": "application/json",
  },

  body: JSON.stringify({

    name,
    email,
    phone,
    company,
    service,
    budget,
    message,

    selectedDate: selectedDate
      ?.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }),

    selectedTime,

  }),

});
  setStep(4);
}

  return (

    <main className="contactPage">

      {/* Hero */}

      <section className="contactHero">

        <span className="contactBadge">
          Book a Discovery Call
        </span>

        <h1>
          Let's Build Something
          <br />
          Amazing Together.
        </h1>

        
  
      </section>

      {/* Booking Layout */}

 <section className="bookingWrapper">

  {step === 1 ? (

    <div className="bookingCard">

          {/* Left */}

          <aside className="bookingSidebar">

  <div className="hostProfile">

  <div className="hostAvatar">

    <img
      src="/images/logo-icon.png"
      alt="LeviconX"
    />

  </div>

  <div>

    

    <h3>
      LeviconX
    </h3>

    <p className="hostSub">
      Premium Digital Agency
    </p>

  </div>

</div>

  <div className="meetingDetails">

  <div className="detailItem">

    <div className="detailIcon">
      <Clock3 size={20} strokeWidth={2} />
    </div>

    <div>
      <strong>30 Minutes</strong>
      <small>Discovery Call</small>
    </div>

  </div>

  <div className="detailItem">

    <div className="detailIcon">
      <Video size={20} strokeWidth={2} />
    </div>

    <div>
      <strong>Google Meet</strong>
      <small>Video Conference</small>
    </div>

  </div>

  <div className="detailItem">

    <div className="detailIcon">
      <Globe size={20} strokeWidth={2} />
    </div>

    <div>
      <strong>Asia/Kolkata</strong>
      <small>GMT +05:30</small>
    </div>

  </div>

  <div className="detailItem">

    <div className="detailIcon">
      <BadgeCheck size={20} strokeWidth={2} />
    </div>

    <div>
      <strong>Free Consultation</strong>
      <small>No hidden charges</small>
    </div>

  </div>

</div> 

</aside>

          {/* Center */}

          <div className="bookingCalendar">

   <div className="calendarHeader">

  <h3>
    {currentMonth.toLocaleString("default", {
      month: "long",
      year: "numeric",
    })}
  </h3>

  <div className="calendarNav">

    <button
      className="calendarArrow"
      onClick={previousMonth}
    >
      ←
    </button>

    <button
      className="calendarArrow"
      onClick={nextMonth}
    >
      →
    </button>

  </div>

</div>

<div className="weekDays">

  <span>SUN</span>
  <span>MON</span>
  <span>TUE</span>
  <span>WED</span>
  <span>THU</span>
  <span>FRI</span>
  <span>SAT</span>

</div>

<div className="calendarGrid">

  {calendarDays.map((day, index) => {

    if (!day) {
      return (
        <span
          key={index}
          className="empty"
        />
      );
    }

    const todayOnly = new Date();
    todayOnly.setHours(0, 0, 0, 0);

    const currentDay = new Date(day);
    currentDay.setHours(0, 0, 0, 0);

    const isPast = currentDay < todayOnly;

    const isToday =
      currentDay.getTime() === todayOnly.getTime();

    const isSelected =
      selectedDate &&
      currentDay.getTime() ===
      selectedDate.getTime();

    return (

      <button
        key={index}
        disabled={isPast}
       onClick={() => {

  setSelectedDate(day);

}}
        
        className={`day
          ${isSelected ? "active" : ""}
          ${isToday ? "today" : ""}
          ${isPast ? "disabled" : ""}
        `}
      >
        {day.getDate()}
      </button>

    );

  })}

</div>
  

</div>

          {/* Right */}

          <div className="bookingSlots">

             <h3>

               {selectedDate
               ? "Available Times"
               : "Select a Date"}

                </h3>

                 {!selectedDate ? (

    <div className="emptySlots">

      Choose a date from the calendar
      to view available times.

    </div>

  ) : (

    <div className="timeGrid">

      {visibleTimes.map((time) => (

        <button

          key={time}

          className={`timeButton ${
            selectedTime === time
              ? "activeTime"
              : ""
          }`}

          onClick={() => {

  setSelectedTime(time);

  setStep(2);

}}

        >

          {time}

        </button>

      ))}

    </div>

  )}

</div>

                 </div>
   ) : step === 2 ? (

    <div className="bookingCard">

  {/* Left */}
 
  <aside className="bookingSidebar">

    <div className="hostProfile">

      <div className="hostAvatar">
        L
      </div>

      <div>

        <span className="hostLabel">
          LeviconX
        </span>

        <h3>
          Discovery Call
        </h3>

      </div>

    </div>

    <div className="meetingInfo">

      <h2>
        Your Booking
      </h2>

    </div>

    <div className="meetingDetails">

  <div className="detailItem">

    <div className="detailIcon">
  <CalendarDays size={22} strokeWidth={2} />
</div>

    <div>

      <strong>
        {selectedDate?.toLocaleDateString("en-IN",{
          weekday:"long"
        })}
      </strong>

      <small>

        {selectedDate?.toLocaleDateString("en-IN",{
          day:"numeric",
          month:"long",
          year:"numeric"
        })}

      </small>

    </div>

  </div>

  <div className="detailItem">

    <div className="detailIcon">
  <Clock3 size={22} strokeWidth={2} />
</div>

    <div>

      <strong>{selectedTime}</strong>

      <small>30 Minutes</small>

    </div>

  </div>

  <div className="detailItem">

    <div className="detailIcon">
  <Video size={22} strokeWidth={2} />
</div>

    <div>

      <strong>Google Meet</strong>

      <small>Meeting link after confirmation</small>

    </div>

  </div>

</div>

   <button
  className="backButton"
  onClick={() => setStep(1)}
>
  <ArrowLeft size={18} />
  Back
</button>

  </aside>

  {/* Right */}

 <div className="bookingForm">

  <h2>
    Let's get to know you.
  </h2>

  <p className="formIntro">
    Tell us a little about your project and we'll prepare
    everything before our meeting.
  </p>

  <div className="premiumForm">

    <div className="formRow">

  <label>My name is</label>

  <input
    type="text"
    placeholder="Sunny Lohchab"
    value={name}
    onChange={(e) => setName(e.target.value)}
  />

  {errors.name && (
    <span className="errorText">
      {errors.name}
    </span>
  )}

</div>

<div className="formRow">

  <label>Email</label>

  <input
    type="email"
    placeholder="hello@example.com"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
  />

  {errors.email && (
    <span className="errorText">
      {errors.email}
    </span>
  )}

</div>

<div className="formRow">

  <label>Phone</label>

  <input
    type="tel"
    placeholder="+91 98765 43210"
    value={phone}
    onChange={(e) => setPhone(e.target.value)}
  />

  {errors.phone && (
    <span className="errorText">
      {errors.phone}
    </span>
  )}

</div>

<div className="formRow">

  <label>Company</label>

  <input
    type="text"
    placeholder="Your Company"
    value={company}
    onChange={(e) => setCompany(e.target.value)}
  />

</div>

<div className="formRow">

  <label>I need</label>

  <select
    value={service}
    onChange={(e) => setService(e.target.value)}
  >

    <option value="">
      Select Service
    </option>

    <option>
      Website Design (UI & UX)
    </option>

    <option>
      Web Development
    </option>

    <option>
      Branding
    </option>

    <option>
      SEO
    </option>

  </select>

  {errors.service && (
    <span className="errorText">
      {errors.service}
    </span>
  )}

</div>

<div className="formRow">

  <label>Budget</label>

  <select
    value={budget}
    onChange={(e) => setBudget(e.target.value)}
  >

    <option value="">
      Select Budget
    </option>

    <option>
      ₹50K - ₹1L
    </option>

    <option>
      ₹1L - ₹3L
    </option>

    <option>
      ₹3L+
    </option>

  </select>

  {errors.budget && (
    <span className="errorText">
      {errors.budget}
    </span>
  )}

</div>

<div className="formRow textareaRow">

  <label>Project</label>

  <textarea
    placeholder="Tell us about your project..."
    value={message}
    onChange={(e) => setMessage(e.target.value)}
  />

</div>

<button
  className="submitButton"
  onClick={() => {

    if (validateForm()) {

      setStep(3);

    }

  }}
>

  Review Booking

</button>

  </div>

</div>

  </div>

) : step === 3 ? (

  <div className="bookingCard reviewBookingCard">

  <div className="reviewWrapper">

    <h2>
      Review Your Booking
    </h2>

    <p className="reviewText">
      Please review your meeting details before confirming your discovery call.
    </p>

    <div className="reviewCard">

      <div className="reviewRow">
        <span>Date</span>

        <strong>
          {selectedDate?.toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </strong>
      </div>

      <div className="reviewRow">
        <span>Time</span>
        <strong>{selectedTime}</strong>
      </div>

      <div className="reviewRow">
        <span>Meeting</span>
        <strong>30 Minutes</strong>
      </div>

      <div className="reviewRow">
        <span>Platform</span>
        <strong>Google Meet</strong>
      </div>

      <hr />

      <div className="reviewRow">
        <span>Name</span>
        <strong>{name || "-"}</strong>
      </div>

      <div className="reviewRow">
        <span>Email</span>
        <strong>{email || "-"}</strong>
      </div>

      <div className="reviewRow">
        <span>Phone</span>
        <strong>{phone || "-"}</strong>
      </div>

      <div className="reviewRow">
        <span>Company</span>
        <strong>{company || "-"}</strong>
      </div>

      <div className="reviewRow">
        <span>Service</span>
        <strong>{service || "-"}</strong>
      </div>

      <div className="reviewRow">
        <span>Budget</span>
        <strong>{budget || "-"}</strong>
      </div>

      <div className="reviewRow">

        <span>Project Details</span>

        <p>
          {message
            ? message
            : "No additional project details provided."}
        </p>

      </div>

    </div>

    <div className="reviewButtons">

      <button
        className="backButton"
        onClick={() => setStep(2)}
      >
        ← Back
      </button>

      <button
  className="submitButton"
  onClick={confirmBooking}
>
  Confirm Booking
</button>

    </div>

  </div>

</div>



) : step === 4 ? (

  <div className="bookingCard successBookingCard">

    <div className="successWrapper">

      <div className="successIcon">
  ✓
</div>

      <h2>Booking Confirmed</h2>

      <p className="successText">
        Thank you for scheduling a discovery call with LeviconX.
        We've received your request and a confirmation email is
        on its way.
      </p>

      <div className="successCard">

        <div className="successRow">
          <span>Date</span>
          <strong>
            {selectedDate?.toLocaleDateString("en-IN", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </strong>
        </div>

        <div className="successRow">
          <span>Time</span>
          <strong>{selectedTime}</strong>
        </div>

        <div className="successRow">
          <span>Duration</span>
          <strong>30 Minutes</strong>
        </div>

        <div className="successRow">
          <span>Platform</span>
          <strong>Google Meet</strong>
        </div>

      </div>

      <div className="successButtons">

        <button
          className="backButton"
          onClick={() => setStep(1)}
        >
          Book Another Call
        </button>

        <a
          href="/"
          className="homeButton"
        >
          Back to Home
        </a>

      </div>

    </div>

  </div>

) : null}

</section>

</main>

);
}