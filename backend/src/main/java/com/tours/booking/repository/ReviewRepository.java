package com.tours.booking.repository;

import com.tours.booking.model.Review;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ReviewRepository extends JpaRepository<Review, String> {
    List<Review> findByPackageId(String packageId);
    List<Review> findByUserId(String userId);
}
