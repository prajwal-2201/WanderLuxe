package com.tours.booking.service;

import com.tours.booking.model.TourPackage;
import java.util.List;

public interface PackageService {
    List<TourPackage> getAllPackages();
    TourPackage getPackageById(String id);
    TourPackage createPackage(TourPackage tourPackage);
    TourPackage updatePackage(String id, TourPackage tourPackage);
    void deletePackage(String id);
    List<TourPackage> searchPackages(String destination, String category, Double maxPrice);
    List<TourPackage> getPackagesByCountry(String country);
}
