package com.tours.booking.service;

import com.tours.booking.model.Review;
import com.tours.booking.model.TourPackage;
import com.tours.booking.repository.ReviewRepository;
import com.tours.booking.repository.PackageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ReviewServiceImpl implements ReviewService {

    @Autowired
    private ReviewRepository reviewRepository;

    @Autowired
    private PackageRepository packageRepository;

    @Override
    public Review createReview(Review review) {
        Review saved = reviewRepository.save(review);
        updatePackageRating(review.getPackageId());
        return saved;
    }

    @Override
    public List<Review> getReviewsByPackageId(String packageId) {
        return reviewRepository.findByPackageId(packageId);
    }

    @Override
    public List<Review> getReviewsByUserId(String userId) {
        return reviewRepository.findByUserId(userId);
    }

    @Override
    public void deleteReview(String id) {
        Review r = reviewRepository.findById(id).orElse(null);
        if (r != null) {
            String pkgId = r.getPackageId();
            reviewRepository.deleteById(id);
            updatePackageRating(pkgId);
        }
    }

    private void updatePackageRating(String packageId) {
        List<Review> reviews = reviewRepository.findByPackageId(packageId);
        if (reviews.isEmpty()) return;
        
        double sum = 0;
        for (Review r : reviews) {
            sum += r.getRating();
        }
        double avg = sum / reviews.size();
        
        TourPackage pkg = packageRepository.findById(packageId).orElse(null);
        if (pkg != null) {
            pkg.setRating(Math.round(avg * 10.0) / 10.0);
            packageRepository.save(pkg);
        }
    }
}
