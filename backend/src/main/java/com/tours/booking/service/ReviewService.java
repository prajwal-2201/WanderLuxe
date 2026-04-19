package com.tours.booking.service;

import com.tours.booking.model.Review;
import java.util.List;

public interface ReviewService {
    Review createReview(Review review);
    List<Review> getReviewsByPackageId(String packageId);
    List<Review> getReviewsByUserId(String userId);
    void deleteReview(String id);
}
