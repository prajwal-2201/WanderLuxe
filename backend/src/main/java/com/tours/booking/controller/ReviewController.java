package com.tours.booking.controller;

import com.tours.booking.model.Review;
import com.tours.booking.security.UserDetailsImpl;
import com.tours.booking.service.ReviewService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reviews")
@CrossOrigin(origins = "*")
public class ReviewController {

    @Autowired
    private ReviewService reviewService;

    @PostMapping
    @PreAuthorize("hasAnyRole('USER', 'ADMIN')")
    public ResponseEntity<Review> createReview(@RequestBody Review review) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) auth.getPrincipal();
        review.setUserId(userDetails.getId());
        return ResponseEntity.ok(reviewService.createReview(review));
    }

    @GetMapping("/package/{packageId}")
    public ResponseEntity<List<Review>> getReviewsByPackageId(@PathVariable String packageId) {
        return ResponseEntity.ok(reviewService.getReviewsByPackageId(packageId));
    }
}
