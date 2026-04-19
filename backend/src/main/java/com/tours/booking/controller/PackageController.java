package com.tours.booking.controller;

import com.tours.booking.model.TourPackage;
import com.tours.booking.service.PackageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/packages")
@CrossOrigin(origins = "*")
public class PackageController {

    @Autowired
    private PackageService packageService;

    // Public exact
    @GetMapping
    public ResponseEntity<List<TourPackage>> getAllPackages(
            @RequestParam(required = false) String destination,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) Double maxPrice) {
        if (destination != null || category != null || maxPrice != null) {
            return ResponseEntity.ok(packageService.searchPackages(destination, category, maxPrice));
        }
        return ResponseEntity.ok(packageService.getAllPackages());
    }

    @GetMapping("/country/{country}")
    public ResponseEntity<List<TourPackage>> getPackagesByCountry(@PathVariable String country) {
        return ResponseEntity.ok(packageService.getPackagesByCountry(country));
    }

    @GetMapping("/{id}")
    public ResponseEntity<TourPackage> getPackageById(@PathVariable String id) {
        return ResponseEntity.ok(packageService.getPackageById(id));
    }

    // Admin protected routes
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<TourPackage> createPackage(@RequestBody TourPackage tourPackage) {
        return ResponseEntity.ok(packageService.createPackage(tourPackage));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<TourPackage> updatePackage(@PathVariable String id, @RequestBody TourPackage tourPackage) {
        return ResponseEntity.ok(packageService.updatePackage(id, tourPackage));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> deletePackage(@PathVariable String id) {
        packageService.deletePackage(id);
        return ResponseEntity.ok().build();
    }
}
