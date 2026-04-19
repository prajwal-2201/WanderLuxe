package com.tours.booking.service;

import com.tours.booking.model.Booking;
import java.util.List;

public interface BookingService {
    Booking createBooking(Booking booking);
    Booking getBookingById(String id);
    List<Booking> getBookingsByUserId(String userId);
    List<Booking> getAllBookings();
    Booking updateBookingStatus(String id, String status);
    void cancelBooking(String id);
}
