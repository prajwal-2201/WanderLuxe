package com.tours.booking.repository;

import com.tours.booking.model.TourPackage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

public interface PackageRepository extends JpaRepository<TourPackage, String> {
    List<TourPackage> findByCountry(String country);

    @Modifying
    @Transactional
    @Query("UPDATE TourPackage p SET p.availableSlots = :slots WHERE p.id = :id")
    void updateAvailableSlots(@Param("id") String id, @Param("slots") int slots);
}
