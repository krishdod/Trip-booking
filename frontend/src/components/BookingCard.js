import React from 'react';
import { FaPlane, FaBus, FaCalendar, FaClock } from 'react-icons/fa';
import './BookingCard.css';

const BookingCard = ({ booking, isUpcoming }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', { 
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  };


  const getStatusClass = (status) => {
    return `status-badge status-${status.toLowerCase()}`;
  };

  const Icon = isUpcoming ? FaPlane : FaBus;

  return (
    <div className={`booking-card ${isUpcoming ? 'upcoming' : 'completed'}`}>
      <div className="booking-header">
        <div className="booking-id-section">
          <span className="booking-label">Booking ID: {booking.bookingId}</span>
          <span className={getStatusClass(booking.status)}>{booking.status}</span>
        </div>
        <Icon className="booking-icon" />
      </div>

      <div className="booking-content">
        <div className="booking-route">
          <FaPlane className="route-icon" />
          <span>{booking.tripRoute}</span>
        </div>

        <div className="booking-info-row">
          <div className="booking-info-item">
            <FaCalendar />
            <span>{formatDate(booking.date)}</span>
          </div>
          <div className="booking-info-item">
            <FaClock />
            <span>{booking.tripId?.departureTime || '08:30 AM'} - {booking.tripId?.arrivalTime || '01:30 PM'}</span>
          </div>
        </div>

        <div className="booking-seats">
          <span>Seats: {booking.seats.join(', ')}</span>
        </div>
      </div>

      <div className="booking-visual">
        <Icon className="booking-large-icon" />
      </div>
    </div>
  );
};

export default BookingCard;
