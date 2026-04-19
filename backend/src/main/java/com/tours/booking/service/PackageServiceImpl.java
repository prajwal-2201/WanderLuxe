package com.tours.booking.service;

import com.tours.booking.exception.ResourceNotFoundException;
import com.tours.booking.model.TourPackage;
import com.tours.booking.repository.PackageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class PackageServiceImpl implements PackageService {

    @Autowired
    private PackageRepository packageRepository;

    @Override
    public List<TourPackage> getAllPackages() {
        return packageRepository.findAll();
    }

    @Override
    public List<TourPackage> getPackagesByCountry(String country) {
        return packageRepository.findByCountry(country);
    }

    @Override
    public TourPackage getPackageById(String id) {
        return packageRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Package not found with id " + id));
    }

    @Override
    public TourPackage createPackage(TourPackage tourPackage) {
        tourPackage.setCreatedAt(LocalDateTime.now());
        return packageRepository.save(tourPackage);
    }

    @Override
    public TourPackage updatePackage(String id, TourPackage tourDetails) {
        TourPackage existing = getPackageById(id);
        existing.setTitle(tourDetails.getTitle());
        existing.setDestination(tourDetails.getDestination());
        existing.setDescription(tourDetails.getDescription());
        existing.setPrice(tourDetails.getPrice());
        existing.setDuration(tourDetails.getDuration());
        existing.setCategory(tourDetails.getCategory());
        existing.setAvailableSlots(tourDetails.getAvailableSlots());
        existing.setImages(tourDetails.getImages());
        existing.setItinerary(tourDetails.getItinerary());
        return packageRepository.save(existing);
    }

    @Override
    public void deletePackage(String id) {
        TourPackage existing = getPackageById(id);
        packageRepository.delete(existing);
    }

    @Override
    public List<TourPackage> searchPackages(String destination, String category, Double maxPrice) {
        List<TourPackage> all = packageRepository.findAll();
        return all.stream().filter(p -> {
            boolean match = true;
            if (destination != null && !destination.isEmpty()) {
                match = match && p.getDestination().toLowerCase().contains(destination.toLowerCase());
            }
            if (category != null && !category.isEmpty()) {
                match = match && p.getCategory().equalsIgnoreCase(category);
            }
            if (maxPrice != null) {
                match = match && p.getPrice() <= maxPrice;
            }
            return match;
        }).collect(Collectors.toList());
    }
}
