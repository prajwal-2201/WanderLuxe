package com.tours.booking.service;

import com.tours.booking.exception.ResourceNotFoundException;
import com.tours.booking.model.Booking;
import com.tours.booking.model.TourPackage;
import com.tours.booking.repository.BookingRepository;
import com.tours.booking.repository.PackageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class BookingServiceImpl implements BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private PackageService packageService;

    @Autowired
    private PackageRepository packageRepository;

    @Override
    public Booking createBooking(Booking booking) {
        // Validate package exists
        TourPackage pkg = packageService.getPackageById(booking.getPackageId());

        // Default travelers to 1 if null
        int travelers = booking.getTravelers() != null ? booking.getTravelers() : 1;

        // Ensure slots available
        if (pkg.getAvailableSlots() == null || pkg.getAvailableSlots() < travelers) {
            throw new IllegalArgumentException("Not enough slots available for this package");
        }

        // Reduce available slots directly — avoids lazy collection loading
        int newSlots = pkg.getAvailableSlots() - travelers;
        packageRepository.updateAvailableSlots(pkg.getId(), newSlots);

        booking.setTravelers(travelers);
        booking.setTotalPrice(pkg.getPrice() * travelers);
        booking.setBookingStatus("CONFIRMED");
        booking.setPaymentStatus("COMPLETED");
        booking.setCreatedAt(LocalDateTime.now());

        return bookingRepository.save(booking);
    }

    @Override
    public Booking getBookingById(String id) {
        return bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with id " + id));
    }

    @Override
    public List<Booking> getBookingsByUserId(String userId) {
        return bookingRepository.findByUserId(userId);
    }

    @Override
    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    @Override
    public Booking updateBookingStatus(String id, String status) {
        Booking booking = getBookingById(id);
        booking.setBookingStatus(status);
        return bookingRepository.save(booking);
    }

    @Override
    public void cancelBooking(String id) {
        Booking booking = getBookingById(id);
        if (booking.getBookingStatus().equals("CANCELLED")) {
            throw new IllegalArgumentException("Booking is already cancelled");
        }
        
        // Return slots
        TourPackage pkg = packageService.getPackageById(booking.getPackageId());
        pkg.setAvailableSlots(pkg.getAvailableSlots() + booking.getTravelers());
        packageService.updatePackage(pkg.getId(), pkg);

        booking.setBookingStatus("CANCELLED");
        bookingRepository.save(booking);
    }
}
